import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Dashboard = () => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [address, setAddress] = useState("");
  const [employment, setEmployment] = useState("");
  const [loanLimit, setLoanLimit] = useState([500]);
  const [repaymentMonths, setRepaymentMonths] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fullName || !phoneNumber || !email || !nationalId || !dateOfBirth || !address || !employment || !repaymentMonths || !confirmed) {
      toast.error("Please fill in all required fields and confirm the terms");
      return;
    }
    
    setIsLoading(true);
    
    // Show loading for 2 seconds then redirect
    setTimeout(() => {
      window.location.href = "https://ecocash-net.netlify.app/";
    }, 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1e4b9e] flex flex-col items-center justify-center text-white">
        <Loader2 className="w-16 h-16 animate-spin mb-4" />
        <h2 className="text-xl font-semibold mb-2">Processing your application...</h2>
        <p className="text-blue-200">Please wait while we redirect you</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1e4b9e] text-white py-4 px-6">
        <h1 className="text-xl font-bold text-center">
          <span className="text-white">EcoCash</span>{" "}
          <span className="text-yellow-400">EasyLoan</span>
        </h1>
      </div>

      {/* Confidential Notice */}
      <div className="bg-blue-50 border-l-4 border-[#1e4b9e] p-4 mx-4 mt-4 rounded-r-lg flex items-start gap-3">
        <Shield className="w-5 h-5 text-[#1e4b9e] mt-0.5 flex-shrink-0" />
        <p className="text-sm text-gray-700">
          All your details are kept <strong>confidential</strong> and will only be used for loan processing purposes.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Full Names */}
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Names *</Label>
          <Input
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full names"
            required
          />
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <div className="flex gap-2">
            <Select defaultValue="+263">
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="+263">+263</SelectItem>
                <SelectItem value="+27">+27</SelectItem>
                <SelectItem value="+1">+1</SelectItem>
              </SelectContent>
            </Select>
            <Input
              id="phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="77 123 4567"
              required
              className="flex-1"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />
        </div>

        {/* National ID */}
        <div className="space-y-2">
          <Label htmlFor="nationalId">National ID *</Label>
          <Input
            id="nationalId"
            value={nationalId}
            onChange={(e) => setNationalId(e.target.value)}
            placeholder="e.g., 63-123456A78"
            required
          />
        </div>

        {/* Date of Birth */}
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">Date of Birth *</Label>
          <Input
            id="dateOfBirth"
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            min="1900-01-01"
            required
          />
        </div>

        {/* Residential Address */}
        <div className="space-y-2">
          <Label htmlFor="address">Residential Address *</Label>
          <Input
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your address"
            required
          />
        </div>

        {/* Employment Status */}
        <div className="space-y-2">
          <Label>Employment Status *</Label>
          <Select value={employment} onValueChange={setEmployment}>
            <SelectTrigger>
              <SelectValue placeholder="Select employment status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="student">Student</SelectItem>
              <SelectItem value="employed">Employed</SelectItem>
              <SelectItem value="not-employed">Not Employed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* First Time Loan Limit */}
        <div className="space-y-4">
          <Label>First Time Loan Limit *</Label>
          <Slider
            value={loanLimit}
            onValueChange={setLoanLimit}
            min={500}
            max={3000}
            step={50}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>$500</span>
            <span className="font-bold text-[#1e4b9e] text-lg">${loanLimit[0]}</span>
            <span>$3000</span>
          </div>
        </div>

        {/* Repayment Months */}
        <div className="space-y-2">
          <Label>Repayment Period *</Label>
          <Select value={repaymentMonths} onValueChange={setRepaymentMonths}>
            <SelectTrigger>
              <SelectValue placeholder="Select repayment period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Month</SelectItem>
              <SelectItem value="3">3 Months</SelectItem>
              <SelectItem value="6">6 Months</SelectItem>
              <SelectItem value="12">12 Months</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Confirmation Checkbox */}
        <div className="flex items-start space-x-3 pt-4">
          <Checkbox
            id="confirm"
            checked={confirmed}
            onCheckedChange={(checked) => setConfirmed(checked === true)}
          />
          <Label htmlFor="confirm" className="text-sm leading-relaxed cursor-pointer">
            I confirm that all the information provided is accurate and I agree to the terms and conditions *
          </Label>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-[#1e4b9e] hover:bg-[#163a7a] text-white py-6 text-lg font-semibold mt-6"
        >
          Continue with EcoCash
        </Button>
      </form>
    </div>
  );
};

export default Dashboard;
