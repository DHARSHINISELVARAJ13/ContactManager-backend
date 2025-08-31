const  asyncHandler=require('express-async-handler');
//@desc Get all contacts
//@route GET /api/contacts
//@access public
const getContacts = asyncHandler(async(req,res) =>{
    res.status(200).json({message: "Get all contact"});
});
//@desc Get all contacts
//@route GET /api/contacts:id
//@access public
const getContact = asyncHandler(async(req,res) =>{
    res.status(200).json({message:`Get contact for ${req.params.id}`});
});

//@desc create all contacts
//@route POST /api/contacts
//@access public
const createContact = asyncHandler(async(req,res) =>{
    console.log("The request is:",req.body);
    const{name,email,age}=req.body;
    if(!name||!email||!age)
    {
        res.status(400);
        throw new Error("All fields are mandatory");//error msg is not in json it in html so we
        //need to create a custom middleware
    }
    res.status(200).json({message:"Create contact"});
});
//@desc update all contacts
//@route PUT /api/contacts/:id
//@access public
const updateContact = asyncHandler(async(req,res) =>{
    res.status(200).json({message:`Update contact for ${req.params.id}`});
});
//@desc delete all contacts
//@route DELETE /api/contacts/:id
//@access public
const deleteContact = asyncHandler(async(req,res) =>{
    res.status(200).json({message:`Delete contact for ${req.params.id}`});
});

module.exports={getContact,getContacts,createContact,updateContact,deleteContact};