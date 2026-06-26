# -*- coding: utf-8 -*-
import os

dst = r'C:\Users\36350\AppData\Roaming\TRAE SOLO CN\ModularData\ai-agent\work-mode-projects\6a3c81f37e09c7e0860179bc\index.html'

with open(dst, 'r', encoding='utf-8') as f:
    content = f.read()

# Find the first occurrence of heritage-section and remove it up to solar-section end
# The first insertion is after teaware-section, before the first parallax-section
# We need to remove from <!-- 4.5 非遗茶文化精髓 --> to </section> of solar-section

marker_start = '        <!-- 4.5 非遗茶文化精髓 -->'
marker_end = '        </section>\n\n<div class="parallax-section">'

# Find first occurrence
first_idx = content.find(marker_start)
if first_idx == -1:
    print('Marker not found')
    exit()

# Find the end marker after the first start
end_idx = content.find(marker_end, first_idx)
if end_idx == -1:
    print('End marker not found')
    exit()

# We need to remove from first_idx to end_idx + len(marker_end) - len('\n\n<div class="parallax-section">')
# Actually we want to keep the parallax-section div, so remove up to but not including it
remove_end = end_idx + len('        </section>\n')

content = content[:first_idx] + content[remove_end:]

with open(dst, 'w', encoding='utf-8') as f:
    f.write(content)

print('Fixed! Removed first duplicate insertion.')
print('New size:', os.path.getsize(dst), 'bytes')
