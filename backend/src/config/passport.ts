import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as MicrosoftStrategy } from 'passport-microsoft';

// Replace with your actual credentials
const FACEBOOK_APP_ID = process.env.FACEBOOK_APP_ID || 'your-facebook-app-id';
const FACEBOOK_APP_SECRET = process.env.FACEBOOK_APP_SECRET || 'your-facebook-app-secret';

passport.use(new LocalStrategy(
    function(username, password, done) {
        // In a real application, you would find a user in your database
        if (username === 'test' && password === 'test') {
            return done(null, { id: 'test-user', username: 'test' });
        } else {
            return done(null, false, { message: 'Incorrect username or password.' });
        }
    }
));
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || 'your-google-client-id';
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || 'your-google-client-secret';
const MICROSOFT_CLIENT_ID = process.env.MICROSOFT_CLIENT_ID || 'your-microsoft-client-id';
const MICROSOFT_CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET || 'your-microsoft-client-secret';

passport.use(new FacebookStrategy({
  clientID: FACEBOOK_APP_ID,
  clientSecret: FACEBOOK_APP_SECRET,
  callbackURL: "/auth/facebook/callback"
},
function(accessToken, refreshToken, profile, cb) {
  // In a real application, you would find or create a user in your database
  // User.findOrCreate({ facebookId: profile.id }, function (err, user) {
  //   return cb(err, user);
  // });
  console.log(profile);
  return cb(null, profile);
}));

passport.use(new GoogleStrategy({
  clientID: GOOGLE_CLIENT_ID,
  clientSecret: GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
},
function(accessToken, refreshToken, profile, cb) {
    // In a real application, you would find or create a user in your database
  // User.findOrCreate({ googleId: profile.id }, function (err, user) {
  //   return cb(err, user);
  // });
  console.log(profile);
  return cb(null, profile);
}));

passport.use(new MicrosoftStrategy({
    clientID: MICROSOFT_CLIENT_ID,
    clientSecret: MICROSOFT_CLIENT_SECRET,
    callbackURL: "http://localhost:3000/auth/microsoft/callback",
    scope: ['user.read']
  },
  function(accessToken, refreshToken, profile, done) {
    // In a real application, you would find or create a user in your database
    // User.findOrCreate({ microsoftId: profile.id }, function (err, user) {
    //   return done(err, user);
    // });
    console.log(profile);
    return done(null, profile);
  }
));

passport.serializeUser(function(user, cb) {
  cb(null, user);
});

passport.deserializeUser(function(obj: any, cb) {
  cb(null, obj);
});

export default passport;
