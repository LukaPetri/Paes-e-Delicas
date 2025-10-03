import ProgressStepper from '../ProgressStepper';

export default function ProgressStepperExample() {
  const steps = [
    { id: 1, label: 'Select Items' },
    { id: 2, label: 'Your Info' },
    { id: 3, label: 'Review' },
    { id: 4, label: 'Payment' },
    { id: 5, label: 'Confirmed' },
  ];

  return (
    <div className="max-w-4xl">
      <ProgressStepper currentStep={2} steps={steps} />
    </div>
  );
}
