class errorhandler extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
    }}
    export const errorMiddleware = (err, req, res, next) => {  
        err.msg = err.msg || 'Internal Server Error';
        err.statusCode = err.statusCode || 500;
        res.status(err.statusCode).json({
            status: err.status,
            message: err.msg,
        }); 
     }
     export default errorhandler;
