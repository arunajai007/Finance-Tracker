const Transactions = require("../../models/transactionModel")

const getSummary = async (req,res)=>{
    try {
        const transaction = await Transactions.find({
            userId:  req.user.id
        })

        let income = 0;
        let expense = 0;

        transaction.forEach(txn=>{
            if(txn.type === "income"){
                income += txn.amount
            }
            else{
                expense+= txn.amount
            }
        })

        const balance = income - expense;

        let score = 0;

        if(income >0){
            score = ((income - expense)/income)*100;
            score = Math.max(0, Math.min(score, 100))
        }

        res.json({
            income,
            expense,
            balance,
            score: Number(score.toFixed(2))
        })
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

module.exports = getSummary;