function submitForm(){
    var id = document.test.id.value;
    var grade = document.test.grade.value;
    var ok = new RegExp("^("+grade+")[0-9]{6}$").test(id);

    if(!ok){
        alert("学号输入错误！");
        return false;
    }

    alert("问卷提交成功！");
    return true;
}