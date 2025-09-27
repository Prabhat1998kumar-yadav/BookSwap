const { addBookController, allBookController, userBookController } = require("../controllers/bookController");
const authMiddleware = require("../middlewares/authMiddleware");

const router=require("express").Router();

router.post("/",authMiddleware,addBookController)
router.get("/",authMiddleware,allBookController)
router.get("/my",authMiddleware,userBookController)

module.exports=router;