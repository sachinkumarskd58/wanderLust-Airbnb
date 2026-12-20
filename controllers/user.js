const User= require("../models/user.js")

module.exports.renderSignupForm= (req,res)=>{
res.render("./users/signUp.ejs")
}

module.exports.signup= async (req,res,next)=>{
    try{
    let { username, email, password } = req.body;
    const newUser= new User({ email , username });
    const registeredUser= await User.register(newUser , password);
    console.log(registeredUser);
    req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
       req.flash("success","Welcome to WanderLust!"); 
        req.session.save((saveErr) => {
             if(saveErr){
                 return next(saveErr);
             }
             return res.redirect("/listings");
        });
    });

    } catch(err){
        req.flash("error", err.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginForm= (req,res)=>{
    res.render("./users/login.ejs");
}

module.exports.login= (req,res,next)=>{
    req.flash("success","Welcome back to wanderLust!");
    let redirectUrl= res.locals.redirectUrl || "/listings";
    req.session.save((err) => {
        if(err){
            return next(err);
        }
        return res.redirect(redirectUrl);
    });
}

module.exports.logout= (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out!");
        req.session.save((saveErr) => {
            if(saveErr){
                return next(saveErr);
            }
            return res.redirect("/listings");
        });
    })
}