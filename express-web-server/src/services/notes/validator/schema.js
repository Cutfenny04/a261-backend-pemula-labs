import Joi from 'joi';

export const notePayloadSchema = Joi.object({
  title: Joi.string().required().max(50),
  body: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).required(),
});

export const noteQuerySchema = Joi.object({
  title: Joi.string().empty(),
});
//Artinya: title wajib berupa teks, maksimal 50 karakter. body wajib berupa teks. tags wajib berupa array berisi teks.