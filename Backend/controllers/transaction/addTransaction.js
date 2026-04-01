const Transactions = require("../../models/transactionModel")

const addTransaction = async(req,res)=>{
    try {
        const {amount, type, category} = req.body;

        const transaction = await Transactions.create({
            userId: req.user.id,
            amount,
            type,
            category
        })

        res.status(201).json(transaction)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

module.exports = addTransaction;