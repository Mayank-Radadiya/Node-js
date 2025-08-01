import { UrlShort } from "../models/url.model.js";


export const  redirectUrlFun = async (req ,res) => {
    const shortId = req.params.id;
    const entry = await UrlShort.findOneAndUpdate({
        shortId
    },{
        $push:{
            visitHistory: {
                timestamps: Date.now()
            }
        }
    })
    res.redirect(entry.redirectUrl);
}