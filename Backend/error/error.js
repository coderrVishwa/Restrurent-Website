class ErrorHandler extends Error{
    constructor(meassage,statusCode){
        super(meassage);
        this.statusCode=statusCode;
    }
}
export const errorMiddleware=(err,req,res,next)=>{
    const statusCode=err.statusCode || 500;
    const meassage=err.meassage || "Internal server error  ";

    return res.status(err.statusCode).json({
        success:false,
        meassage:err.meassage
    });

  
}
export default ErrorHandler;