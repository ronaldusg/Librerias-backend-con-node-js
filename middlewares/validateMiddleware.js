import Joi from "joi";

const tareaSchema = Joi.object({
  titulo: Joi.string().min(3).required(),
  descripcion: Joi.string().allow(""),
  fecha: Joi.date().iso().required(),
});

export const validateTarea = (req, res, next) => {
  const { error } = tareaSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};