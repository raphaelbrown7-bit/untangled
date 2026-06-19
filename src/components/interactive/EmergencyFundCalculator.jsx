import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Shield } from 'lucide-react';

export default function EmergencyFundCalculator() {
    const [rent, setRent] = useState(1500);
    const [utilities, setUtilities] = useState(200);
    const [food, setFood] = useState(400);
    const [insurance, setInsurance] = useState(300);
    const [other, setOther] = useState(300);
    const [months, setMonths] = useState(6);

    const monthlyExpenses = rent + utilities + food + insurance + other;
    const targetFund = monthlyExpenses * months;

    return (
        <div className="my-8 p-6 rounded-2xl bg-cosmic-navy-light border border-cosmic">
            <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-golden" />
                <h3 className="text-lg font-medium text-light">Emergency Fund Calculator</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="text-sm text-muted mb-2 block">Rent/Mortgage ($)</label>
                    <Input
                        type="number"
                        value={rent}
                        onChange={(e) => setRent(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Utilities ($)</label>
                    <Input
                        type="number"
                        value={utilities}
                        onChange={(e) => setUtilities(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Food ($)</label>
                    <Input
                        type="number"
                        value={food}
                        onChange={(e) => setFood(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Insurance ($)</label>
                    <Input
                        type="number"
                        value={insurance}
                        onChange={(e) => setInsurance(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Other Essentials ($)</label>
                    <Input
                        type="number"
                        value={other}
                        onChange={(e) => setOther(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Target Months</label>
                    <Input
                        type="number"
                        value={months}
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
            </div>

            <div className="space-y-3 p-4 rounded-xl bg-cosmic-navy-lighter">
                <div className="flex justify-between">
                    <span className="text-muted">Monthly Essentials:</span>
                    <span className="text-light font-medium">${monthlyExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-cosmic">
                    <span className="text-light font-medium">Target Emergency Fund:</span>
                    <span className="text-golden font-bold text-xl">${targetFund.toLocaleString()}</span>
                </div>
            </div>
            
            <p className="text-sm text-muted mt-4">
                This is your safety net. Build it gradually—start with 1 month, then 3, then 6.
            </p>
        </div>
    );
}