import { Link, useLocation } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const SuccessPage = () => {
  const location = useLocation();
  const appId = (location.state as any)?.appId || "CC-XXXXXX";

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <div className="glass-card p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-success" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Application Submitted!</h1>
          <p className="text-muted-foreground mb-6">
            Your credit card application has been received and is under review.
          </p>
          <div className="bg-secondary/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground">Application ID</p>
            <p className="text-xl font-bold gradient-text">{appId}</p>
          </div>
          <p className="text-xs text-muted-foreground mb-6">
            You will be notified once your application is processed. 
            Typically takes 3-5 business days.
          </p>
          <div className="flex flex-col gap-2">
            <Link to="/account">
              <Button className="w-full">Go to Dashboard</Button>
            </Link>
            <Link to="/">
              <Button variant="outline" className="w-full">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default SuccessPage;
