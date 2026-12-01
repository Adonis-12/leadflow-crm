import transporter from "./transporter.js";

export const sendWelcomeEmail = async ({to, name}) => {
   try{ 
        await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: to,
        subject: "Welcome to Our App",
        text: `Hi ${name}, welcome to our app!`
    }
    );
    console.log(`Welcome email sent to ${to}`);
    return true
}catch(err){
    throw new Error(`Failed to send welcome email to ${to}: ${err.message}`);
}
};



