import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { createResume,deleteResume,getResumeById,getUserResumes, updateResume } from '../controllers/resumeController.js'
import { uploadResumeImages } from '../controllers/uploadImages.js'
const resumeRouter=express.Router()

import upload1 from '../middleware/uploadMiddleware.js';

resumeRouter.post('/',protect,createResume)
resumeRouter.get('/',protect,getUserResumes)
resumeRouter.get('/:id',protect,getResumeById)

resumeRouter.put('/:id',protect,updateResume)
resumeRouter.put(
  '/:id/upload-images',
  
  protect,
  upload1.fields([
    { name: 'thumbnail', maxCount: 1 },
    { name: 'profileImage', maxCount: 1 },
  ]),
  uploadResumeImages
);
resumeRouter.delete('/:id',protect,deleteResume)

export default resumeRouter


