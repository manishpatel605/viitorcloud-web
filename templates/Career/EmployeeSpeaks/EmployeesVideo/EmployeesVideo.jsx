import { Video } from "@/components";

export default function EmployeesVideo({
  employeeVideo = "/video/employee-speak.mp4",
  wrapperClass = "bg-white",
}) {
  return (
    <div className={`  p-3 w-full h-full flex ${wrapperClass}`}>
      <div className="my-auto">
        <Video url={employeeVideo} className="object-fill w-full h-full" />
      </div>
    </div>
  );
}
