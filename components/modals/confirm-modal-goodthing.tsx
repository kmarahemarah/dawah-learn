'use client';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
interface ConfirmModalProps {
    children: React.ReactNode;
    onConfirm: () => void;
}
export const ConfirmModalgood = ({children, onConfirm}: ConfirmModalProps): React.ReactNode => {


    return (


        <AlertDialog>
            <AlertDialogTrigger asChild>
                {children}
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>هل انت متأكد؟</AlertDialogTitle>
                    
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>لا ارجع</AlertDialogCancel>
                    <AlertDialogAction onClick={onConfirm}>اكيد</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}