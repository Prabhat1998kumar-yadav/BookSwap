
const Request=require("../model/Request")


const requestBookController=async(req,res)=>{
    
    const request = await Request.create({ ...req.body, requester: req.user.id });
    res.json(request);
}
const updateRequestStatusController=async(req,res)=>{
    const request = await Request.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(request);
}
const requestUserBookController=async(req,res)=>{
    
 const requests = await Request.find().populate({
        path: "book",
        match: { owner: req.user.id },
    }).populate("requester", "name email");
    res.json(requests);
}

module.exports={
    requestBookController,
    updateRequestStatusController,
    requestUserBookController
}