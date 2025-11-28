import React from 'react'
import TemplateThree from './TemplateThree'
import TemplateTwo from './TemplateTwo'
import TemplateOne from './TemplateTwo'

const RenderResume = ({
    templateId,
    resumeData,
    containerWidth
}) => {
    switch(templateId){
        case '01':

    
  return (
    <div>
      <TemplateOne resumeData={resumeData} containerWidth={containerWidth}/>
    </div>
  )

  case '02':
    return(
        <TemplateTwo resumeData={resumeData} containerWidth={containerWidth}/>

    )

    case '03':
        return(
            <TemplateThree resumeData={resumeData} containerWidth={containerWidth}/>
        )

    default:
        return(
            <TemplateOne resumeData={resumeData} containerWidth={containerWidth}/>
        )
        
}

}

export default RenderResume
