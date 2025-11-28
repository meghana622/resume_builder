
import Resume from "../models/resumeModel.js";
import fs from 'fs'
import path from "path";
export const createResume=async(req,res)=>{
    try {
        const {title}=req.body
        //default template
         const defaultResumeData = {
            profileInfo: {
                profileImg: null,
                previewUrl: '',
                fullName: '',
                designation: '',
                summary: '',
            },
            contactInfo: {
                email: '',
                phone: '',
                location: '',
                linkedin: '',
                github: '',
                website: '',
            },
            workExperience: [
                {
                    company: '',
                    role: '',
                    startDate: '',
                    endDate: '',
                    description: '',
                },
            ],
            education: [
                {
                    degree: '',
                    institution: '',
                    startDate: '',
                    endDate: '',
                },
            ],
            skills: [
                {
                    name: '',
                    progress: 0,
                },
            ],
            projects: [
                {
                    title: '',
                    description: '',
                    github: '',
                    liveDemo: '',
                },
            ],
            certifications: [
                {
                    title: '',
                    issuer: '',
                    year: '',
                },
            ],
            languages: [
                {
                    name: '',
                    progress: '',
                },
            ],
            interests: [''],
        };

        const newResume=await Resume.create({
                userId:req.user._id,
                title,
                ...defaultResumeData,
                ...req.body
        })
        res.status(201).json({message:newResume})
    } catch (error) {
        res.json(500).json({message:"Failed to create resume",error:error.message})
    }

}

//get resume function 

export const getUserResumes=async(req,res)=>{
    try {
          const resumes=await Resume.find({userId:req.user._id}).sort({
            updatedAt:-1
          })
          res.json(resumes)
    } catch (error) {
         res.json(500).json({message:"Failed to get resume",error:error.message})
        
    }
}
//get resume by id
export const getResumeById=async(req,res)=>{
    try {
        const resume= await Resume.findOne({_id:req.params.id,userId:req.user._id})
        if(!resume){
            return res.status(404).json({message:"Resume not found"})
        }
        res.json(resume)
    } catch (error) {
        res.status(500).json({message:"failed to get resumes",error:error.message})
    }
}

//update resume

export const updateResume=async(req,res)=>{
    try {
        const resume=await Resume.findOne({
         _id:req.params.id,
        userId:req.user._id
        })
       if(!resume){
        return res.status (404).json({message:"resume not found or not authorized"})
       }
       //merge upadated resumes
       Object.assign(resume,req.body)
       const savedResume=await resume.save()
       res.json(savedResume)
    } catch (error) {
        return res.status (500).json({message:"failed to update resume"})
    }

}

//delete resume

export const deleteResume=async(req,res)=>{
    try {
       const resume=await Resume.findOne({
        _id:req.params.id,
        userId:req.user._id
       }) 
       if(!resume){
        return res.status(404).json({message:"Resume not found or not authorized"})
       }
       //create upload folder and store the resume there
       const uploadFolder=path.join(process.cwd(),'uploads')
       //delete thumbnail function
       if(resume.thumbnailLink){
        const oldThumbnail=path.join(uploadFolder,path.basename(resume.thumbnailLink))
        if(fs.existsSync(oldThumbnail)){
            fs.unlinkSync(oldThumbnail)
        }
       }
       if(resume.profileInfo.profilePreviewUrl){
        const oldProfile=path.join(
            uploadFolder,
            path.basename(resume.profileInfo.profilePreviewUrl)

        )
        if(fs.existsSync(oldProfile)){
            fs.unlinkSync(oldProfile)
        }
       }
       const deleted=await Resume.findOneAndDelete({
        _id:req.params.id,
        userId:req.user._id
       })
       if(!deleted){
        return res.status(404).json({message:"resume not found or not authorized"})
       }
       res.json({message:"Resume deleted successfully"})
    } catch (error) {
        res.status(500).json({message:"failed to delete resume",error:error.message})
    }
} 



