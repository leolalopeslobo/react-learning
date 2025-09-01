import React from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';

const schema = yup.object({
    quizInstructions: yup.string().required('Quiz Instructions is required'),
    questions: yup.array().of(
        yup.object({
            text: yup.string().required('Question text is required'),
            options: yup.array().of(
                yup.object({
                    text: yup.string().required('Option text is required'),
                    correct: yup.boolean()
                })
            ),
            weight: yup.number().min(1).required('Question weight is required'),
            hint: yup.string()
        })
    ),
    numberOfAttempts: yup.number().min(1).required('Number of attempts is required'),
    passingScore: yup.number().min(0).max(100).required('Passing score is required'),
    enableRetry: yup.boolean()
});

const QuizConfiguration = () => {
    const { register, handleSubmit, control, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            questions: [
                {
                    text: '',
                    options: [
                        { text: '', correct: false },
                        { text: '', correct: false },
                        { text: '', correct: false },
                        { text: '', correct: false }
                    ],
                    weight: '',
                    hint: ''
                }
            ],
            enableRetry: false
        }
    });

    const { fields: questionFields, append: addQuestion, remove: removeQuestion } = useFieldArray({
        control,
        name: 'questions'
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <div className="container p-4">
            <div className="row justify-content-center">
                <div className="col-12">
                    <div className="bg-white p-4 rounded shadow-sm">
                        <h4 className="mb-4">Quiz Configuration</h4>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="mb-3">
                                <div className="mb-1">Quiz Instructions</div>
                                <textarea rows={4} className="form-control" placeholder="Describe about the Quiz" {...register("quizInstructions")}></textarea>
                                <div style={{ height: "10px" }}>
                                    {errors.quizInstructions?.message ? (<span className="text-danger small">{errors.quizInstructions.message}</span>) : null}
                                </div>
                            </div>

                            <div className="mb-3">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span>MCQ Questions</span>
                                    <button type="button" className="btn btn-link btn-sm text-primary p-0" onClick={() => addQuestion({ text: '', options: [{ text: '', correct: false }, { text: '', correct: false }, { text: '', correct: false }, { text: '', correct: false }], weight: '', hint: '' })}>
                                        <FontAwesomeIcon icon={faPlus} /> Add Question
                                    </button>
                                </div>

                                {questionFields.map((question, qIndex) => (
                                    <div key={question.id} className="bg-light p-3 mb-3" style={{ border: '1px dotted #6c757d' }}>
                                        <div className="mb-3">
                                            <div className="mb-1">Question {qIndex + 1}</div>
                                            <textarea rows={2} className="form-control" placeholder="Enter Your Question" {...register(`questions.${qIndex}.text`)}></textarea>
                                        </div>

                                        <div className="row">
                                            <div className="col-md-6 mb-2">
                                                <div className="mb-1">Option A</div>
                                                <input type="text" className="form-control" placeholder="Enter Option A" {...register(`questions.${qIndex}.options.0.text`)} />
                                            </div>
                                            <div className="col-md-6 mb-2">
                                                <div className="mb-1">Option B</div>
                                                <input type="text" className="form-control" placeholder="Enter Option B" {...register(`questions.${qIndex}.options.1.text`)} />
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-md-6 mb-2">
                                                <div className="mb-1">Option C</div>
                                                <input type="text" className="form-control" placeholder="Enter Option C" {...register(`questions.${qIndex}.options.2.text`)} />
                                            </div>
                                            <div className="col-md-6 mb-2">
                                                <div className="mb-1">Option D</div>
                                                <input type="text" className="form-control" placeholder="Enter Option D" {...register(`questions.${qIndex}.options.3.text`)} />
                                            </div>
                                        </div>

                                        <div className="row">
                                            <div className="col-md-6 mb-2">
                                                <div className="mb-1">Question weight</div>
                                                <input type="number" className="form-control" placeholder="Enter Weight" {...register(`questions.${qIndex}.weight`)} />
                                            </div>
                                            <div className="col-md-6 mb-2">
                                                <div className="mb-1">Optional Hint</div>
                                                <input type="text" className="form-control" placeholder="Enter Hint" {...register(`questions.${qIndex}.hint`)} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mb-4">
                                <div className="mb-3">Quiz Settings</div>
                                <div className="bg-light p-3" style={{ border: '1px dotted #6c757d' }}>
                                    <div className="row">
                                        <div className="col-md-6 mb-2">
                                            <div className="mb-1">Number of Attempts<span className="text-danger">*</span></div>
                                            <input type="number" className="form-control" placeholder="Enter Your Question" {...register("numberOfAttempts")} />
                                        </div>
                                        <div className="col-md-6 mb-2">
                                            <div className="mb-1">Passing Score (%)<span className="text-danger">*</span></div>
                                            <input type="number" className="form-control" placeholder="Enter Passing Score" {...register("passingScore")} />
                                        </div>
                                    </div>
                                    <div className="form-check">
                                        <input type="checkbox" className="form-check-input" {...register("enableRetry")} />
                                        <label className="form-check-label">Enable Retry</label>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex justify-content-between">
                                <button type="button" className="btn btn-outline-blue ps-4 pe-4">Cancel</button>
                                <button type="submit" className="btn btn-custom-blue s-4">Save & Continue</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizConfiguration;