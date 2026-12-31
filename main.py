import sys
data=open(sys.argv[1],'rb').read()
if data:
    t=data.endswith(b'\n')
    a=data.split(b'\n')
    if t:a.pop()
    sys.stdout.buffer.write(b'\n'.join(a[::-1])+(b'\n' if t else b''))







