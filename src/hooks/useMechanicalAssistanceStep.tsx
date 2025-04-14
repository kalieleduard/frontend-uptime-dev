import { useEffect, useState } from "react";
import { ActivationStep, MechanicalAssistance } from "../models/mechanicalAssistance";
import { addMechanicalAssistanceActivationStep, deleteMechanicalAssistanceActivationStep, updateMechanicalAssistanceActivation, updateMechanicalAssistanceActivationStep } from "../api/mechanicalAssistance";
import { fetchMechanicalAssistance } from "../api/fetchMechanicalAssistance";

function useMechanicalAssistanceStep(mechanicalAssistance?: MechanicalAssistance | null, open?: boolean) {

    const [menuIndex, setMenuIndex] = useState<number>(-1);
    const [addStepIndex, setAddStepIndex] = useState<number>(-1);
    const [addStepPosition, setAddStepPosition] = useState<string>('');
    const [newStep, setNewStep] = useState<string>('');
    const [newStepLoading, setNewStepLoading] = useState<boolean>(false);
    const [steps, setSteps] = useState<ActivationStep[]>([]);

    const addStepBefore = (index: number) => {
        setAddStepIndex(index);
        setAddStepPosition('before');
        setMenuIndex(-1);
    }

    useEffect(() => {
        const fetchSteps = async (assistanceId: string) => {
            const assistance = await fetchMechanicalAssistance(assistanceId);
            if (assistance) {
                setSteps(assistance.activation?.steps ?? []);
            }
        }
        if(open && mechanicalAssistance?.id) fetchSteps(mechanicalAssistance.id);
    }, [open]);

    const addStepAfter = (index: number) => {
        setAddStepIndex(index);
        setAddStepPosition('after');
        setMenuIndex(-1);
    }

    const deleteStep = (index: number) => {
        if(mechanicalAssistance?.id) deleteMechanicalAssistanceActivationStep(mechanicalAssistance.id, steps[index])
        const newSteps = [...steps];
        newSteps.splice(index, 1);
        setSteps(newSteps);
        setMenuIndex(-1);
    }

    const markStepStatus = (index: number) => {
        const newSteps = [...steps];
        newSteps[index] = {
            ...newSteps[index],
            done: !newSteps[index].done,
            date: new Date(),
            responsible: 'Torre de controle'
        }
        setSteps(newSteps);
        if(mechanicalAssistance?.id) {
            updateMechanicalAssistanceActivationStep(
                mechanicalAssistance?.id, 
                {
                    ...newSteps[index],
                    done: newSteps[index].done,
                    date: new Date(),
                    responsible: 'Torre de controle'
                },
                index,
            )
        }
    }

    const handleCancelAddStep = () => {
        setAddStepIndex(-1);
        setAddStepPosition('');
        setNewStep('');
    }

    const handleAddStep = async (position: string, index: number) => {
        setNewStepLoading(true);
        const newSteps = [...steps];
        if (position === 'before') {
            newSteps.splice(index, 0, {
                step: newStep,
                responsible: '',
                done: false
            });
        } else {
            newSteps.splice(index + 1, 0, {
                step: newStep,
                responsible: '',
                done: false
            });
        }
        if(mechanicalAssistance?.id) {
            const id = await addMechanicalAssistanceActivationStep(
                mechanicalAssistance?.id, 
                {
                    step: newStep,
                    responsible: 'Torre de controle',
                    done: false
                },
                position === 'before' ? index : index + 1,
            );
            if (id) {
                const updatedSteps = [...newSteps];
                const stepIndex = position === 'before' ? index : index + 1;
                updatedSteps[stepIndex] = {
                    ...updatedSteps[stepIndex],
                    id: id
                };
                setSteps(updatedSteps);
                // setSteps(newSteps);
                setAddStepIndex(-1);
                setAddStepPosition('');
                setNewStep('');
            }
            
            setNewStepLoading(false);
        } else {
            setNewStepLoading(false);
        }
    }

    return {
        menuIndex, setMenuIndex,
        steps, addStepIndex, addStepPosition, newStep, setNewStep, newStepLoading,
        addStepBefore, addStepAfter,
        deleteStep, markStepStatus,
        handleCancelAddStep, handleAddStep
    }
}

export default useMechanicalAssistanceStep;