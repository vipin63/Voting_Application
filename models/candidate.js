const mongoose =require('mongoose');
const { type } = require('node:os');
const { boolean } = require('webidl-conversions');
const candidateSchema =new mongoose.Schema({
    name:{
        type: String,
        required:true
    },
     party:{
        type:String,
        required:true
     },
     age:{
        type:String,
        required:true

     },
     votes:[
        {
            user:{
                type:mongoose.Schema.ObjectId,
                ref:'User',
                required:true
            },
            votedAt:{
                type:Date,
                default:Date.now()
            }

        }
     ],
     voteCount:{
        type:Number,
        default:0
     }
})
const Candidate= mongoose.model('Candidate', candidateSchema);
module.exports= Candidate;