const userModal = require("../model/userModal");
const calculateSalary = require("../utils/salaryCalculation");

const payslipController=async (req,res)=>{
    console.log("payslip controller is called")
    try {
        const {userId,leaveCount}=req.body;
        const user=await userModal.findOne({userId:userId});
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found with this userId"
            })
        }

        const salaryDetails=calculateSalary(user,leaveCount);
        console.log("salary details is ",salaryDetails) 

        res.status(200).json({
            success:true,
            message:"payslip generated successfully",
            salaryDetails
        }) 

    } catch (err) {
        console.log("something is gone wrong while generating payslip",err.message)
        res.status(500).json({
            success:false,
            message:"something is gone wrong while generating payslip"
        })
    }
}
module.exports={payslipController};