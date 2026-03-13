const userModal = require("../model/userModal");

const createUsercontroller = async (req, res) => {
  try {
    const {
      name,
      userId,
      designation,
      joiningDate,
      basicSalary,
      hraPercentage,
      daPercentage,
      otherAllowancePercentage,
      pfPercentage,
      esiPerscentage,
    } = req.body;
    const user = await userModal.create({
      name,
      userId,
      designation,
      joiningDate,
      basicSalary,
      hraPercentage,
      daPercentage,
      otherAllowancePercentage,
      pfPercentage,
      esiPerscentage,
    });
    res.status(200).json({
      success: true,
      message: "user created successfully",
      user,
    });
  } catch (err) {
    console.log("somehinng is gone wrong while creating user", err.message);
    res.status(500).json({
      success: false,
      message: "something is gone wrong while creating user",
    });
  }
};

const getUsercontroller = async (req, res) => {
  try {
    const allUser = await userModal.find();
    res.status(200).json({
      success: true,
      message: "all user get successfully",
      allUser,
    });
  } catch (err) {
    console.log("something  is gone wrong while getting user", err.message);
    res.status(500).json({
      success: false,
      message: "something is gone wrong while getting user",
    });
  }
};

const getOneUserController = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModal.findById(id);
    res.status(200).json({
      success: true,
      message: "user get successfully",
      user,
    });
  } catch (err) {
    console.log("something  is gone wrong while getting user", err.message);
    res.status(500).json({
      success: false,
      message: "something is gone wrong while getting user",
    });
  }
};

const updateUserController = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      designation,
      joiningDate,
      basicSalary,
      hraPercentage,
      daPercentage,
      otherAllowancePercentage,
      pfPercentage,
      esiPerscentage,
    } = req.body;
    const user = await userModal.findByIdAndUpdate(
      id,
      {
        name,
        designation,
        joiningDate,
        basicSalary,
        hraPercentage,
        daPercentage,
        otherAllowancePercentage,
        pfPercentage,
        esiPerscentage,
      },
      { new: true },
    );
    res.status(200).json({
      success: true,
      message: "user updated successfully",
      user,
    });
  } catch (err) {
    console.log("something  is gone wrong while updating user", err.message);
    res.status(500).json({
      success: false,
      message: "something is gone wrong while updating user",
    });
  }
};

const deleteUserController=async(req,res)=>{
    try {
        const {id}=req.params
        await userModal.findByIdAndDelete(id)
        res.status(200).json({
            success:true,
            message:"user deleted successfully"
        })
        
    } catch (err) {
        console.log("something  is gone wrong while deleting user", err.message);
        res.status(500).json({
            success: false,
            message: "something is gone wrong while deleting user",
        }); 
    }
}



module.exports = {
  createUsercontroller,
  getUsercontroller,
  getOneUserController,
  updateUserController,
  deleteUserController
};
