const validateSchema = (schema, source = 'body') => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);   
    if(!result.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
    }
    if(req[source] === 'query') {
      res.locals.validatedQuery = result.data;
    } else {
      req[source] = result.data;
    }
    next();
  }}

export default validateSchema;