# MixDeck server image: Node API + ffmpeg + Demucs (CPU PyTorch). Build from the repository root:
#   docker build -f server/Dockerfile -t mixdeck .
# NOTE: written from the Demucs/PyTorch docs; not built in the authoring sandbox (no registry access
# for PyTorch there). Run a real separation once after building before relying on it.
FROM node:22-bookworm-slim

RUN apt-get update \
 && apt-get install -y --no-install-recommends ffmpeg python3 python3-venv python3-pip ca-certificates \
 && rm -rf /var/lib/apt/lists/*

# pinned to a combination known to work together (demucs 4.0.1 needs numpy<2 and torchaudio with a backend)
RUN python3 -m venv /opt/venv \
 && /opt/venv/bin/pip install --no-cache-dir "numpy<2" torch==2.2.2 torchaudio==2.2.2 --index-url https://download.pytorch.org/whl/cpu \
 && /opt/venv/bin/pip install --no-cache-dir demucs==4.0.1 soundfile

ENV NODE_ENV=production \
    PYTHON_BIN=/opt/venv/bin/python \
    DATA_DIR=/data \
    TORCH_HOME=/data/torch \
    PORT=8080

WORKDIR /app
COPY server/package.json server/package.json
COPY server/src server/src
COPY server/separator server/separator
COPY index.html studio.html admin.html login.html signup.html account.html contact.html privacy.html terms.html abtest.html styles.css md-client.js md-dsp.js ./

RUN mkdir -p /data && chown -R node:node /data /app
USER node
VOLUME /data
EXPOSE 8080
CMD ["node", "server/src/index.js"]
