"""
Loads VoxCPM2 on a small graphics card. The full weights need about 8 GB; here
every large layer is stored in 8 bits (one scale per row) and widened only while
it is used, which fits a 4 GB card with no audible loss.
"""
import json, os
import torch
import torch.nn.functional as F
from torch import nn

DTYPE = torch.bfloat16


class Int8Linear(nn.Module):
    def __init__(self, in_features, out_features, bias=True, device=None, dtype=None):
        super().__init__()
        self.in_features, self.out_features = in_features, out_features
        self.register_buffer('q', torch.empty(out_features, in_features, dtype=torch.int8, device='cuda'))
        self.register_buffer('scale', torch.empty(out_features, 1, dtype=DTYPE, device='cuda'))
        self.bias = nn.Parameter(torch.empty(out_features, dtype=DTYPE, device='cuda'), requires_grad=False) if bias else None

    @property
    def weight(self):
        return self.q.to(DTYPE).mul_(self.scale)

    def fill(self, w):
        w = w.to('cuda', torch.float32)
        s = w.abs().amax(1, keepdim=True).clamp_(min=1e-8) / 127
        self.q.copy_((w / s).round_().clamp_(-127, 127).to(torch.int8))
        self.scale.copy_(s.to(DTYPE))
        # The scale is stored rounded: fold what it lost back into the integers.
        self.q.copy_((w / self.scale.float()).round_().clamp_(-127, 127).to(torch.int8))

    def forward(self, x):
        return F.linear(x.to(DTYPE), self.weight, self.bias)


def tensors(path):
    """Reads a .safetensors file one tensor at a time, so it never needs more memory than the largest one."""
    kinds = {'BF16': torch.bfloat16, 'F16': torch.float16, 'F32': torch.float32, 'I64': torch.int64}
    with open(path, 'rb') as f:
        size = int.from_bytes(f.read(8), 'little')
        head = json.loads(f.read(size))
        for key, t in head.items():
            if key == '__metadata__':
                continue
            a, b = t['data_offsets']
            f.seek(8 + size + a)
            yield key, torch.frombuffer(bytearray(f.read(b - a)), dtype=kinds[t['dtype']]).reshape(t['shape'])


def load(max_length=2048):
    from huggingface_hub import snapshot_download
    from transformers import LlamaTokenizerFast
    from voxcpm import VoxCPM
    from voxcpm.model import voxcpm2 as v2

    path = snapshot_download('openbmb/VoxCPM2', local_files_only=True)
    raw = json.load(open(os.path.join(path, 'config.json'), encoding='utf-8'))
    config = v2.VoxCPMConfig.model_validate(raw)
    config.max_length = min(config.max_length, max_length)
    tokenizer = LlamaTokenizerFast.from_pretrained(path)
    vae_conf = getattr(config, 'audio_vae_config', None)
    vae = v2.AudioVAEV2(config=vae_conf) if vae_conf else v2.AudioVAEV2()

    linear = nn.Linear
    nn.Linear = Int8Linear
    try:
        model = v2.VoxCPM2Model(config, tokenizer, vae, None, device='cuda')
    finally:
        nn.Linear = linear
    model.audio_vae = None
    # Move everything that is not already 8-bit; keep integer and rotary tables as they are.
    for p in model.parameters():
        p.data = p.data.to('cuda', DTYPE)
    for m in model.modules():
        for k, b in list(m._buffers.items()):
            if b is not None and not isinstance(m, Int8Linear):
                m._buffers[k] = b.to('cuda', DTYPE if b.is_floating_point() else b.dtype)

    modules, params = dict(model.named_modules()), dict(model.named_parameters())
    buffers = dict(model.named_buffers())
    done, unknown = set(), []
    for key, t in tensors(os.path.join(path, 'model.safetensors')):
        owner, _, leaf = key.rpartition('.')
        m = modules.get(owner)
        if leaf == 'weight' and isinstance(m, Int8Linear):
            m.fill(t)
        elif key in params:
            params[key].data.copy_(t)
        elif key in buffers:
            buffers[key].copy_(t)
        else:
            unknown.append(key)
        done.add(key)
    missing = [k for k in params if k not in done] + [f'{n}.weight' for n, m in modules.items() if isinstance(m, Int8Linear) and f'{n}.weight' not in done]
    if missing or unknown:
        raise RuntimeError(f'weights do not line up: missing {missing[:5]}, unknown {unknown[:5]}')

    sd_path = os.path.join(path, 'audiovae.safetensors')
    if os.path.exists(sd_path):
        sd = dict(tensors(sd_path))
    else:
        sd = torch.load(os.path.join(path, 'audiovae.pth'), map_location='cpu', weights_only=True)
        sd = sd.get('state_dict', sd)
    vae.load_state_dict(sd)
    model.audio_vae = vae.to('cuda', torch.float32)
    model.eval()

    tts = VoxCPM.__new__(VoxCPM)
    tts.tts_model, tts.text_normalizer, tts.denoiser = model, None, None
    return tts
