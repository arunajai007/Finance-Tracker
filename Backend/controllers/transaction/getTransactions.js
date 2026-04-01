const Transactions = require("../../models/transactionModel")

const getTransaction = async(req,res)=>{
    try {
        const transation = await Transactions.find({
            userId: req.user.id
        }).sort({date: -1})

        res.json(transation)
    } catch (error) {
        res.json(500).json({error: error.message})
    }
}

module.exports = getTransaction