const User = require('../models/userModel.js');

const isLogin = async (req, res, next) => {
  try {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private, max-age=0');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    res.set('Last-Modified', new Date().toUTCString());

    if (!req.session.admin_id) {
      return res.redirect('/admin');
    }

    const adminUser = await User.findById(req.session.admin_id);
    
    if (!adminUser || adminUser.is_admin !== 1) {
      req.session.destroy(() => {
        res.clearCookie('admin.ash');
        return res.redirect('/admin');
      });
      return;
    }

    next();
  } catch (error) {
    console.log(error.message);
    res.redirect('/admin');
  }
};

const isLogout = async (req, res, next) => {
  try {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');

    if (req.session.admin_id) {
      return res.redirect('/admin/home');
    }

    next();
  } catch (error) {
    console.log(error.message);
  }
};


module.exports = {
  isLogin,
  isLogout
};
