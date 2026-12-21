import socket,threading,re
def h(c):
 try:
  d=b''
  while b'\r\n\r\n' not in d:
   x=c.recv(8192)
   if not x:return
   d+=x
  head,rest=d.split(b'\r\n\r\n',1)
  m=re.search(rb'Content-Length: (\d+)',head,re.I)
  n=int(m.group(1)) if m else 0
  while len(rest)<n:
   x=c.recv(8192)
   if not x:break
   rest+=x
  head=re.sub(rb'(?im)^Host:.*$',b'Host: 192.168.31.231:18765',head)
  s=socket.create_connection(('192.168.31.231',18765))
  s.sendall(head+b'\r\n\r\n'+rest)
  def p(a,b):
   try:
    while True:
     x=a.recv(8192)
     if not x:break
     b.sendall(x)
   except:pass
  threading.Thread(target=p,args=(c,s),daemon=True).start()
  p(s,c)
 except:pass
srv=socket.socket();srv.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)
srv.bind(('0.0.0.0',28765));srv.listen(50)
while True:
 c,_=srv.accept();threading.Thread(target=h,args=(c,),daemon=True).start()
