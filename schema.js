const Joi=require('joi');
const review = require('./models/review');

module.exports.listingSchema=Joi.object({
    listing:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        location:Joi.string().required(),
        price:Joi.number().min(0).required(),
        image:Joi.object({
            url:Joi.string().uri().required(),
            filename:Joi.string().allow("")
        }).required(),
        country:Joi.string().required()
    }).required(),
});

module.exports.reviewschema=Joi.object({
    review:Joi.object({
        rating:Joi.number().required().min(1).max(5),
        comments:Joi.string().required(),
    }).required(),
}).required();