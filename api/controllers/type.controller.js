import { Type } from "../models/index.js";

export const typeController = {
    async test(req,res){
        res.status(200).json('🎯 En plein dans le mille !');
    }
};