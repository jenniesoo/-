import os
import shutil

src = r'c:\Users\36350\.trae-cn\attachments\6a3c81f37e09c7e0860179bf\9d1e5fb9-9f77-4899-ab74-8884dd87ca31_711261ef-5e77-41f2-8001-29a35f10ea5d_index.html'
dst_dir = r'C:\Users\36350\AppData\Roaming\TRAE SOLO CN\ModularData\ai-agent\work-mode-projects\6a3c81f37e09c7e0860179bc'

try:
    os.makedirs(dst_dir, exist_ok=True)
    print('Directory created/exists:', dst_dir)
except Exception as e:
    print('Error creating directory:', e)
    # Try alternate path
    dst_dir = r'c:\Users\36350\.trae-cn\work\6a3c81f37e09c7e0860179bf'
    os.makedirs(dst_dir, exist_ok=True)
    print('Using alternate directory:', dst_dir)

dst = os.path.join(dst_dir, 'index.html')
shutil.copy2(src, dst)
print('Copied to:', dst)
print('Size:', os.path.getsize(dst))
