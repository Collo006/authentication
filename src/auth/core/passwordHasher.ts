import crypto from "crypto" // crypto uses scrypt which is a secure way of hashing passwords with hidden information

export function hashPassword(password:string, salt:string): Promise<string>{
return new Promise((resolve, reject)=>{
    
crypto.scrypt(password.normalize(),salt, 64, (error,hash)=>{
  if(error) reject(error)

    resolve(hash.toString("hex").normalize())


   })
})
} //salt-random string of characters that ensures that our password can't be guessed

export function generateSalt() {
    return crypto.randomBytes(16).toString("hex").normalize()
}