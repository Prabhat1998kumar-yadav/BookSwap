const { requestBookController, updateRequestStatusController, requestUserBookController } = require("../controllers/requestController");
const authMiddleware = require("../middlewares/authMiddleware");

const router=require("express").Router();

router.post("/",authMiddleware,requestBookController)
router.put("/:id",authMiddleware,updateRequestStatusController)
router.get("/my",authMiddleware,requestUserBookController)

module.exports=router;