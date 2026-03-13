const calculateSalary = (emp, leaveCount) => {
  console.log("employee details in salary calculation is ", emp);
  const basicSalary = Number(emp.basicSalary) || 0;
  const hraPercent = Number(emp.hraPercent) || 0;
  const daPercent = Number(emp.daPercent) || 0;
  const otherAllowancePercent = Number(emp.otherAllowancePercent) || 0;
  const pfPercent = Number(emp.pfPercent) || 0;
  const esiPercent = Number(emp.esiPercent) || 0;
  const leaves = Number(leaveCount) || 0;

  const hra = basicSalary * (hraPercent / 100);
  const da = basicSalary * (daPercent / 100);
  const other = basicSalary * (otherAllowancePercent / 100);

  const gross = basicSalary + hra + da + other;

  const pf = gross * (pfPercent / 100);
  const esi = gross * (esiPercent / 100);

  const leaveDeduction = (gross / 30) * leaves;

  const netSalary = gross - pf - esi - leaveDeduction;
  const name=emp.name;
  console.log("Employee Name: ", name);

  return { hra, da, other, gross, pf, esi, leaveDeduction, netSalary ,name};
};

module.exports = calculateSalary;
