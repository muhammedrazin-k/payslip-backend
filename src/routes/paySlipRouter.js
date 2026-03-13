const express=require("express");
const { payslipController } = require("../controller/paySlipController");

const router=express.Router();

router.post("/generate-payslip",payslipController)

module.exports=router;