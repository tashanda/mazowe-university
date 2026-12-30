const http=require('http')
const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url')
http.createServer((req,res)=>{
 res.setHeader('Content-Type','application/json');res.setHeader('Access-Control-Allow-Origin','http://127.0.0.1:3100');res.setHeader('Access-Control-Allow-Headers','*');res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS')
 let body='';req.on('data',v=>body+=v);req.on('end',()=>{
 if(req.method==='OPTIONS')return res.end()
 const email=JSON.parse(body||'{}').email||'student@example.test'
 const id=email.split('@')[0],app_metadata={role:id==='staff'?'admin':'applicant'}
 const user={email,id,app_metadata,email_confirmed_at:new Date().toISOString(),user_metadata:{}}
 const token=enc({alg:'HS256',typ:'JWT'})+'.'+enc({sub:id,email,app_metadata,exp:Math.floor(Date.now()/1000)+3600,role:'authenticated'})+'.YWJj'
 if(req.url.includes('/user')){
 try{let claims=JSON.parse(Buffer.from(req.headers.authorization.split('.')[1],'base64url'));return res.end(JSON.stringify({...user,id:claims.sub,email:claims.email,app_metadata:claims.app_metadata}))}catch{res.statusCode=401;return res.end('{}')}}
 res.end(JSON.stringify(req.url.includes('/otp')?{}:{access_token:token,refresh_token:'dummy',token_type:'bearer',expires_in:3600,user}))
 })
}).listen(5559,'127.0.0.1')
