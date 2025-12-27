'use client'
import * as Z from "zod"
import axios from "axios";
 import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Form,FormControl,FormDescription,FormField,FormItem,FormLabel,FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
type TittleFormProps = { cardid: string };
const formSchema =Z.object({
    description: Z.string().min(1, {
message: "description is required",}).max(300,{message:"the maximum words is 300 WORD"})
})
const DescriptionForm = ({ cardid }: TittleFormProps) => {
 const router = useRouter()
const [isEditing,setIsEditing] = useState(false)
const toggleEdit =()=>setIsEditing((current)=>!current)//this will make the false to true and true to false

    const form =useForm<Z.infer<typeof formSchema>>({
        resolver:zodResolver(formSchema),
        defaultValues:{
            description: ""

        }, mode:"onChange"
    })
    const {isSubmitting,isValid} = form.formState

    const onSubmit = async(values :Z.infer<typeof formSchema>) =>{

        
    try{
      await axios.patch(`/api/admin/${cardid}`,values);
      toast.success("Course Description updated successfully");
      toggleEdit()
      router.refresh()//refresh the page to see the changes
      

    }catch{toast.error("Something went wrong")}
    
        
    }
    

    return (

<div className="mt-6 border  rounded-md p-4 md:w-179 ">
 <div className="font-medium flex items-center justify-between">
<div className="flex justify-between items-center mb-1">
            <label className="font-medium text-sm">وصف الشبهة بالتفصيل <span className="text-red-500">*</span></label>
          </div>
 <Button  className="hover:bg-gray-400" onClick={toggleEdit} variant={"ghost"}>
    {isEditing  ? (
        <>cansel </>
    ): (
        <>
        <Pencil className="h-4 w-4 mr-2" />
           </>
    )}
 </Button>
 </div>
 {!isEditing &&(
    // <p className={cn("text-sm text-gray-600",!initialData.description && "text-gray-300 italic"  )}>
    //     {initialData.description || "No description available"}
    // </p>
    <p>

    </p>
 )}
 {isEditing && (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
                control={form.control}
                name="description"
                render={({field}) => (

                    <FormItem>
                        <FormLabel>Course description</FormLabel>
                        <FormControl>
                            <Textarea disabled={isSubmitting} placeholder="This course is about ...." {...field} />
                        </FormControl>
                        <FormDescription>
                          edit your course description
                            </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <div className="flex">
                <Button disabled={!isValid || isSubmitting} type="submit" className=" mr-2">Save</Button>
                
            </div>
        </form>
    </Form>
 )}
</div>

    )
}
export default DescriptionForm;
//  <div className="mb-4">
//           <div className="flex justify-between items-center mb-1">
//             <label className="font-medium text-sm">وصف الشبهة بالتفصيل <span className="text-red-500">*</span></label>
//           </div>
//           <form onSubmit={handleSubmit}>

//           <Textarea onChange={} rows={4} placeholder="أدخل وصفاً مفصلاً للشبهة" className="text-right" />
//           </form>
//         </div>