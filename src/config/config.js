const env=require('dotenv')
env.config()
if(!process.env.dbString){
throw new Eror("db string is missing in the dotenv")
}
if(!process.env.accessToken){
throw new Error("accessToken is missing in the dotenv")
}
if(!process.env.refreshToken){
throw new Error("refreshToken is missing in the dotenv")
}
if(!process.env.sessionToken){
throw new Error("sessionToken is missing in the dotenv")
}
if(!process.env.sessiondb){
throw new Error("sessiondb is missing in the dotenv")
}
if(!process.env.ImageKit){
throw new Error("imagekit privatekey is missing in the dotenv")
}
const secret={db:process.env.dbString,
              accessToken:process.env.accessToken,
              refreshToken:process.env.refreshToken,
              sessionToken:process.env.sessionToken,
              sessionDB:process.env.sessiondb,
              privateKey:process.env.ImageKit
            }

module.exports=secret
