import PracticeAreaFormFields from "@/components/admin/practice-area-form";

export default function NewPracticeAreaPage() {
  return (
    <div>
      <h1 className="font-display text-3xl">New Practice Area</h1>
      <div className="mt-8">
        <PracticeAreaFormFields />
      </div>
    </div>
  );
}
