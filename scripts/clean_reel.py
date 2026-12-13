# Removes the burned-in caption from the Gunsan platter reel and writes a caption-free master for videos.cjs.
# The caption never moves, so its letters are the pixels that stay near-white in every frame. Only those are painted over.
# Run from site/: python scripts/clean_reel.py   (needs: pip install opencv-python-headless)
import os
import subprocess
import cv2
import numpy as np

here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, '../../source-video/gunsan-platter-missrubo.mp4')
out = os.path.join(here, '../../source-video/gunsan-platter-clean.mp4')
ffmpeg = subprocess.run(['node', '-p', "require('ffmpeg-static')"], cwd=os.path.join(here, '..'), capture_output=True, text=True).stdout.strip()

video = cv2.VideoCapture(src)
fps = video.get(cv2.CAP_PROP_FPS)
frames = []
while True:
    ok, frame = video.read()
    if not ok:
        break
    frames.append(frame)
height, width = frames[0].shape[:2]
top, bottom = int(height * .18), int(height * .275)

low = np.percentile(np.stack([f[top:bottom].min(axis=2) for f in frames]), 8, axis=0)
mask = np.zeros((height, width), np.uint8)
mask[top:bottom] = (low > 125).astype(np.uint8) * 255
mask = cv2.dilate(mask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
print(len(frames), 'frames', fps, 'fps', width, height, 'mask px', int((mask > 0).sum()))

pipe = subprocess.Popen([ffmpeg, '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{width}x{height}', '-r', str(fps), '-i', '-',
                         '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
for frame in frames:
    pipe.stdin.write(cv2.inpaint(frame, mask, 5, cv2.INPAINT_TELEA).tobytes())
pipe.stdin.close()
raise SystemExit(pipe.wait())
