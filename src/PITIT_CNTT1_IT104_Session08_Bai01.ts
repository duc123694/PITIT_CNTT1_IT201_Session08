enum weekDays{
    monday ="thứ hai",
    tusday = "thứ ba",
    wesdnesday = "thứ tu",
    thusday = "thứ năm",
    friday ="thứ sau",
    saturday= "thứ bảy",
    sunday = "chủ nhật"
}
for (const key in weekDays){
    console.log(weekDays[key as keyof typeof weekDays]);
}