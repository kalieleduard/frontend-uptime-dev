import { useState } from "react";
import { ActivationStep, MechanicalAssistance } from "../models/mechanicalAssistance";
import { addMechanicalAssistanceActivationStep, updateMechanicalAssistanceActivation, updateMechanicalAssistanceActivationStep } from "../api/mechanicalAssistance";

function useMechanicalAssistanceStep(mechanicalAssistance?: MechanicalAssistance | null) {

    const [menuIndex, setMenuIndex] = useState<number>(-1);
    const [addStepIndex, setAddStepIndex] = useState<number>(-1);
    const [addStepPosition, setAddStepPosition] = useState<string>('');
    const [newStep, setNewStep] = useState<string>('');
    const [steps, setSteps] = useState<ActivationStep[]>([]);

    const addStepBefore = (index: number) => {
        setAddStepIndex(index);
        setAddStepPosition('before');
        setMenuIndex(-1);
    }

    const addStepAfter = (index: number) => {
        setAddStepIndex(index);
        setAddStepPosition('after');
        setMenuIndex(-1);
    }

    const deleteStep = (index: number) => {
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
                    done: !newSteps[index].done,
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

    const handleAddStep = (position: string, index: number) => {
        const newSteps = [...steps];
        if (position === 'before') {
            newSteps.splice(index, 0, {
                step: newStep,
                responsible: 'Torre de controle',
                done: false
            });
        } else {
            newSteps.splice(index + 1, 0, {
                step: newStep,
                responsible: 'Torre de controle',
                done: false
            });
        }
        setSteps(newSteps);
        setAddStepIndex(-1);
        setAddStepPosition('');
        setNewStep('');
        if(mechanicalAssistance?.id) {
            addMechanicalAssistanceActivationStep(
                mechanicalAssistance?.id, 
                {
                    step: newStep,
                    responsible: 'Torre de controle',
                    done: false
                },
                position === 'before' ? index : index + 1,
            )
        }
    }

    return {
        menuIndex, setMenuIndex,
        steps, addStepIndex, addStepPosition, newStep, setNewStep,
        addStepBefore, addStepAfter,
        deleteStep, markStepStatus,
        handleCancelAddStep, handleAddStep
    }
}

export default useMechanicalAssistanceStep;