/*import multer from "multer";
const storage=multer.diskStorage({
    path:(req,res,cb)=>{
        
        cb('null','/upload')

    },
    filename:(req,file,cb)=>{
        cb('null',Date.now()+'_'+file.original)

    }
})
export const upload=multer({
    storage:storage
})
*/

import multer from 'multer';

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'upload/')
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now() + '-' + file.originalname)
    }
})

export const upload = multer({
    storage:storage
})

export default upload;