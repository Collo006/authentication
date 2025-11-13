"user server"

import { z } from "zod";
import { redirect } from "next/navigation";
import { signInSchema, signUpSchema } from "./schemas";
import { generateSalt, hashPassword } from "@/auth/core/passwordHasher";

export async function signIn(unsafeData: z.infer<typeof signInSchema>)
{
    const { success, data } = signInSchema.safeParse(unsafeData)

    if (!success) return "unable to log you in"
    //TODO Implement

    redirect("/")
}

export async function signUp(unsafeData: z.infer<typeof signUpSchema>)
{
    const {success, data } = signUpSchema.safeParse(unsafeData)

    if (!success) return "Unable to create account"
    //TODO Implement

    const existingUser = await db.query.UserTable.findFirst({
        where: eq(UserTable.email, data.email)
    })

    if (existingUser !=null) return "Account already exists for this email"
     
    try{

 

    const salt= generateSalt()
    const hashedPassword =  await hashPassword(data.password,salt)
    const [user] = await db
    .insert(UserTable)
    .values({
        name:data.name,
        email:data.email,
        password:hashedPassword,
        salt,
    })
     .returning({id:UserTable.id, role:UserTable.role})
    
if (user == null)return "Unable to create an account"
await createUserSession(user)
} catch{
   return "Unable to create an account" 
}
    redirect("/")
}



export async function logOut(){
    //TODO Implement
    redirect("/")
}