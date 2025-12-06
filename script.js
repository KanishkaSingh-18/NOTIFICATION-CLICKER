const enableBtn = document.getElementById('enableNotification')
const sendBtn = document.getElementById('sendNotification')

function updateSendBtn(){
    if(Notification.permission==='granted'){
        sendBtn.disabled = false
    }
    else{
        sendBtn.disabled = true
    }
}

updateSendBtn();

enableBtn.addEventListener('click', function(){
    Notification.requestPermission().then(function(permission){
        if(permission==='granted'){
            alert('Notification Enabled')
        }

        else if(permission==='denied'){
            alert('Notification Denied')
        }

        else{
            alert('Permission Request Dismissed')
        }

        updateSendBtn();
    })
})

sendBtn.addEventListener('click', function(){
    if(Notification.permission==='granted'){
        let n = new Notification('👋 Hey there!')

        setTimeout(function() {
        n.close()}, 10000)
    }

    else{
        alert('Please enable notification first!')
    }
})

