var express = require("express");
var router = express.Router();

// load index page
router.get('/', function(req, res){
  res.render('index');
});

// receive message from form
router.post('/send-message', function(req, res){
  var obj = {
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email,
    membership_type: req.body.membership_type,
    donation_amount: req.body.donation_amount,
    payment_method: req.body.payment_method
  };

  // return message with params from form
  res.send(
    "Received message: " +
    obj.first_name + " " +
    obj.last_name + " " +
    obj.email + " " +
    obj.membership_type + " " +
    obj.donation_amount + " " +
    obj.payment_method
  );
});

module.exports = router;