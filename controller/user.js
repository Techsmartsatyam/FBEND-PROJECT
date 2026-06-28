const User=require("../models/user.js");
module.exports.SignUpRender=(req,res)=>{
    res.render("./user/signup.ejs");
};
module.exports.SignUp=async(req,res)=>{
    try{
        let{username,email,password}=req.body;
     const newUser = new User({email,username});
       const registerUser = await  User.register(newUser,password); 
       console.log(registerUser);
       req.login(registerUser,(err)=>{
        if(err){
            return next(err);
        }
         req.flash("success","User registered successfully !!") ; 
       res.redirect("/listings"); 
       });
    }
    catch(e){
req.flash("error",e.message);
res.redirect("/signup");
    }
};
module.exports.LoginRender=(req,res)=>{
   res.render("./user/login.ejs");
};
module.exports.Login= async(req,res)=>{
       
        req.flash("success","Welcome Successfully login !!");
        let redirectUrl=res.locals.redirectUrl ||"/listings";
        res.redirect(redirectUrl);

};
module.exports.Logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","Logout successfully!!");
        res.redirect("/listings");
    });
};