$(function () {
    $('.bar').click(function () {
        // メニューの開閉状態を切り替える
        $('.Menu').toggleClass('open');

        // ハンバーガーボタンのアクティブクラスを切り替えて三本線をバツにする
        $(this).toggleClass('active');
    });
});


/*-----------------------------------------------------------------*/

const maintext = [['',['採用','私は、とある会社で人事採用担当をしている採用太郎'],['採用','日夜、会社に適した人材を追い求めて採用活動を行っている'],
            ['採用','今日は、インターン生を選考するための面接だ'],['採用','しかし、今日面接する学生さん・・・・・・'],
            ['採用','履歴書から妙な雰囲気を感じるんだよな・・・・・・'],['採用','そこはかとなく・・・・・・'],
            ['採用','そこはかとなく、勢いだけで応募しました！という感じがする'],['採用','ただ、物は試しともいうし、一旦会ってみるのも悪くない'],
            ['採用','さて、時間まであと10分'],['採用','どんと迎え入れようっ！！'],
            ['??','こんにちは。山西と申します。本日はよろしくお願いします'],['採用','よろしくお願いします。どうぞおかけください'],
            ['採用','（うーん、まずは何を聞こうかな）']],



            ['','応募のきっかけは？','開発経験について','好きな食べ物は？'],/*１分岐*/

            ['',['採用','このインターンに応募したきっかけはなんですか？'],['山西','就活サイトからです']],/*branch1 */

            ['',['採用','開発経験はどの程度ですか？'],['山西','初学者並だと思います'],['山西','わからないことは都度調べていこうという考え方です']],/*branch2 */

            ['',['採用','好きな食べ物はなんですか？'],['山西','えっ・・・・・・'],['山西','お、オムライスとか、好きです']],/*branch3 */

//-------------------------------

            ['',['採用','（次は何を聞こうかな）']],/*0　通常*/

            ['','学業について','好きな飲み物は？','提出作品について'],/*１分岐*/

            ['',['採用','学校では何を学んでいるんですか？'],['山西','学科に係る分野全般です。専門を見極めている最中、ですね']],/*branch1 */
            ['',['採用','好きな飲み物とかあります？'],['山西','あっ、えーっと'],['山西','メロンソーダが好きです']],/*branch2 */
            ['',['採用','提出作品についてご説明願えますか？'],['山西','紆余曲折あって温めていたものです。提出用に少し改変しました'],['山西','近いうちに別の場所で公開しようと考えています']],/*branch3 */

//-------------------------------

            ['',['採用','（最後に何を聞こうかな）']],/*０　通常*/

            ['','何か言いたいことはある？','好きな色は？','質問は？'],/*１分岐*/

            ['',['採用','何か言いたいことはありますか？'],['山西','採用いただけましたら精一杯頑張ります！'],['山西','よろしくお願いします！']],/*branch1 */
            ['',['採用','好きな色は何色ですか？'],['山西','緑色です'],['採用','へー、そうなんですね笑']],/*branch2 */
            ['',['採用','何か質問はありますか？'],['山西','特にありません']],/*branch3 */

//--------------------------------

            ['',['採用','（こんなものかな）']],/*０　通常*/
            ['./image/02_1.png',['採用','（うわあ、すごく緊張してそう）'],['採用','（大体人となりは分かったし、ここで合否を伝えちゃおうかな！）']],/*３　スチル表示、セリフ*/
        
            ['','採用！！','不採用！！','保留で！'],/*１分岐*/

            ['',['採用','じゃ、採用で！']],/*branch1 */
            ['',['採用','うーん、不採用！']],/*branch2 */
            ['',['採用','合否は後日ご連絡します']],/*branch3 */


            ['end'],
        
            ['',['山西','本当ですか！'],['山西','やったー！やったー！'],['採用','（こうして、我が職場には新しい仲間が増えた）'],['採用','（俺たちの物語はまだ始まったばかり！）'],['採用','（採用太郎の今後の物語に乞うご期待！！）']],//採用エンド
            [''],
            ['',['山西','そうですか・・・'],['山西','本日はお時間をいただきありがとうございました'],['採用','（こうして、我が職場には新しい仲間が増えなかった）'],['採用','（俺たちの物語はまだ始まったばかり！）'],['採用','（採用太郎の今後の物語に乞うご期待！！）']],//不採用エンド
            [''],
            ['',['山西','承知しました'],['山西','本日はお時間をいただきありがとうございました'],['採用','（こうして、我が職場には新しい仲間が増えるかどうかは、まだわからないけれど・・・・・・）'],['採用','（俺たちの物語はまだ始まったばかり！）'],['採用','（採用太郎の今後の物語に乞うご期待！！）']],//保留エンド
            [''],
            ['',['山西','そうですか・・・'],['山西','（なんだか妙な質問をしてくる人だったな・・・・・・）'],['採用','（こうして、我が職場には新しい仲間が増えたり増えなかったり・・・・・・）'],['採用','（俺たちの物語はまだ始まったばかり！）'],['採用','（採用太郎の今後の物語に乞うご期待！！）']],//面接失敗エンド
            ['']   
        ];

const type = [[0,0,0,0,0,0,0,0,0,0,0,1,0,0],/*指示を書き込む*//*(０→通常テキスト),(人物の差し替え指示を書く)*/

            [1,3,3,0],/*（１→分岐）、（スコア記入）*/

            [11,0,3],/*(11→分岐会話1),(人物の差し替え指示を書く)*/
            [12,0,0,3],/*(12→分岐会話2),(人物の差し替え指示を書く)*/
            [13,0,2,0],/*(13→分岐会話3),(人物の差し替え指示を書く)*/

//------------------------------------

            [0,1],/*(０→通常テキスト),(人物の差し替え指示を書く)*/

            [1,2,0,3],/*（１→分岐）、（スコア記入）*/
            [11,0,3],[12,0,2,3],[13,0,2,3],

//------------------------------------
            [0,1],/*(０→通常テキスト),(人物の差し替え指示を書く)*/

            [1,3,0,1],/*（１→分岐）、（スコア記入）*/
            [11,0,0,3],[12,0,3,0],[13,0,3],


//-------------------------------------

            [0,1],/*(０→通常テキスト),(人物の差し替え指示を書く)*/
            [3,0,0],/*(3->スチル表示)*/

            [1,1,-1,100],/*（１→分岐）、（スコア記入）*/

            [11,0],/*(11→分岐会話1),(人物の差し替え指示を書く)*/
            [12,0],/*(12→分岐会話2),(人物の差し替え指示を書く)*/
            [13,0],/*(13→分岐会話3),(人物の差し替え指示を書く)*/

            [10],
        
            [4,3,3,0,0,0],//採用エンド
            [9],
            [4,2,1,0,0,0],//不採用エンド
            [9],
            [4,1,0,0,0,0],//保留エンド
            [9],
            [4,1,2,0,0,0],//面接失敗エンド
            [9]
            ];

let count1 = 0;
let count2 = 0;
let score = 1;
let isTyping = false;
let currentTypeIt = null;

/*進行用--------------------------------------------------------------------------- */

var Check = function(){
    console.log("here is [" + count1 + "]");

    if(count2 != 0){
        console.log("ERROR");
    }

    num = type[count1][0];

    if(num == 0){//テキスト表示
        console.log("0_texts");
        Textflow(1);
    }
    else if(num == 1){//分岐
        console.log("1_brunch");
        MakeBrunchButton([maintext[count1][1],maintext[count1][2],maintext[count1][3]]);
    }
    else if(num == 2){//背景がえ
        ChangeBackground(maintext[count1][0]);
    }
    else if(num == 3){//スチルを表示し、セリフを流す
        VagelyunShowPic(document.getElementById("mainpic1"));
        ChangeMainpic(maintext[count1][0]);
        Textflow(1);
    }
    else if(num == 4){//スチルを削除しセリフを流す
        VagelyShowPic(document.getElementById("mainpic1"));
        eraceMainpic();
        Textflow(1);
    }
    else if(num == 5){/*(5->スチル前面にエンディングテキストを表示)*/
        ChangeMainpic(maintext[count1][0]);
        Textflow(1);
    }
    else if(num == 9){
        location.href = "./index.html"
    }
    else if(num == 10){/*エンドへ飛ぶ */
        console.log("10_ending");
        Ending();
    }
    else if(num == 11){
        console.log("11_texts");
        Textflow(3);
    }
    else if(num == 12){
        console.log("12_texts");
        Textflow(2);
    }
    else if(num == 13){
        console.log("13_texts");
        Textflow(1);
    }
}

var Textflow = async function(num){
    count2++;
    do{
        document.getElementById("maintextbox").innerText = "";
        if((buf = type[count1][count2]) != 0){
            ChangeMainpeople(buf);
        }
        ShowText(maintext[count1][count2]);
        await waitClick(document.body,maintext[count1][count2]);

        count2++;
    }while(count2 < type[count1].length);
    
    if(count2 == type[count1].length){

        console.log("ended the roop");
        count2 = 0;
        count1 += num;

        Check();
    }
}

var ShowText = function(text){

    //return new Promise((resolve => {
    if(Array.isArray(text)){
        console.log("show text by " + text[0]);
        console.log("below..." + text[1]);

        document.getElementById("maintextbox").innerText = "";
        document.getElementById("nametextbox").innerText = text[0];
        document.getElementById("nametextbox").hidden = false;
        isTyping = true;
        currentTypeIt = new TypeIt("#maintextbox", {
            strings: text[1],
            speed: 100,
            loop: false,
            afterComplete: function (){
                console.log("complete");

                isTyping = false;
            }
        }).go();
    }
    else if(typeof text === "string"){
        console.log("show text below " + text);

        document.getElementById("maintextbox").innerText = "";
        document.getElementById("nametextbox").hidden = true;
        isTyping = true;
        currentTypeIt = new TypeIt("#maintextbox", {
            strings: text,
            speed: 100,
            loop: false,
            afterComplete: function(){
                console.log("conplete");

                isTyping = false;
            }
        }).go();
    }
    else{
        console.log("ERROR");
    }//}))
}

var ChangeMainpeople = function(num){//人物の表情を変える
    console.log("change main people to ./image/01_" + num + ".png");

    const buf = document.getElementById("mainpic1");
    buf.src = "./image/01_" + num + ".png";

    Bouncepic(buf);
}

var ChangeMainpic = function(filepass){//スチル表示用
    console.log("change main pic to " + filepass);

    const buf = document.getElementById("stil");
    buf.src = filepass;

    VagelyShowPic(buf);
}

var eraceMainpic = function(){
    console.log("erace main pic");

    const buf = document.getElementById("stil");
    VagelyunShowPic(buf);
}

var ChangeBackground = function(filepass){
    console.log("change background to " + filepass);

    document.getElementById("homebackground").src = filepass;

    count1++;
    count2 = 0;
    Check();
}

var MakeBrunchButton = function(texts){
    console.log("make new buttons to branch");

    document.onclick = null;

    //document.getElementById("mainpic1").style.opacity = 0.6;
    document.getElementById("nametextbox").style.opacity = 0.6;
    document.querySelector(".textBox").style.opacity = 0.6;

    const b1 = document.querySelector(".branch1");
    b1.innerText = texts[0];
    b1.addEventListener("click",SelectBrunch_1);

    const b2 = document.querySelector(".branch2");
    b2.innerText = texts[1];
    b2.addEventListener("click",SelectBrunch_2);

    const b3 = document.querySelector(".branch3");
    b3.innerText = texts[2];
    b3.addEventListener("click",SelectBrunch_3);

    ShownewButton1(b1);
    ShownewButton2(b2);
    ShownewButton3(b3);

}

var SelectBrunch_1 = function(){
    console.log("Selected 1st");
    console.log("score + "+ type[count1][1]);

    afterBrunch();

    score = score * type[count1][1];
    count1 = count1 + 1;
    count2 = 0;

    Check();
}

var SelectBrunch_2 = function(){
    console.log("Selected 2nd root");
    console.log("score + "+ type[count1][2]);

    afterBrunch();

    score = score * type[count1][2];
    count1 += 2;
    count2 = 0;

    Check();
}

var SelectBrunch_3 = function(){
    console.log("Selected 3rd root");
    console.log("score + "+ type[count1][3]);

    afterBrunch();

    score = score * type[count1][3];
    count1 += 3;
    count2 = 0;

    Check();
}

var afterBrunch = function(){
    document.getElementById("nametextbox").style.opacity = 1;
    document.querySelector(".textBox").style.opacity = 1;

    document.querySelector(".branch1").removeEventListener("click",SelectBrunch_1);
    document.querySelector(".branch2").removeEventListener("click",SelectBrunch_2);
    document.querySelector(".branch3").removeEventListener("click",SelectBrunch_3);

    VanishButton1(document.querySelector(".branch1"));
    VanishButton2(document.querySelector(".branch2"));
    VanishButton3(document.querySelector(".branch3"));
}

var waitClick = function(element,text){
    return new Promise(resolve => {
        function handler(){//クリックされた時の挙動を書く
            if(isTyping == true){//Typingならば
                console.log("clicked in typing");
                currentTypeIt.destroy();
                if(Array.isArray(text)){
                document.getElementById("maintextbox").innerText = maintext[count1][count2][1];
                }
                else{
                    document.getElementById("maintextbox").innerText = maintext[count1][count2];
                }
                isTyping = false;

                return;
            }
            else{
                element.removeEventListener("click",handler);

                resolve();
            }
        }

        element.addEventListener("click",handler);
    }

    );
}

var Ending = function(){
    console.log("score is" + score);
    if(score == 0){//面接失敗エンドへ
        count1 += 7;
        count2 = 0;
        Check();
    }
    else if(score < 0){//不採用エンドへ
        count1 += 3;
        count2 = 0;
        Check();
    }
    else if(score >= 100){//保留エンドへ
        count1 += 5;
        count2 = 0;
        Check();
    }
    else{//採用エンドへ
        count1 += 1;
        count2 = 0;
        Check();
    }
}

/*装飾要素------------------------------------------- */
var Bouncepic = function(pic){//要素そのものを入れる
    pic.animate(
        [
            {transform : "translate(-50%,-50%) scale(1,1)"},
            {transform : "translate(-50%,-50%) scale(1,1.1)"},
            {transform : "translate(-50%,-50%) scale(1,0.97)"},
            {transform : "translate(-50%,-50%) scale(1,1)"}
        ],
        {duration : 120
        }
    );
}

var VagelyShowPic = function(pic){//要素そのものを入れる
    pic.animate(
        [
            {opacity : 0},
            {opacity : 1}
        ],
        {duration : 1000,
        fill: "forwards"
        }
    );
}

var VagelyunShowPic = function(pic){//要素そのものを入れる
    pic.animate(
        [
            {opacity : 1},
            {opacity : 0}
        ],
        {duration : 500,
        fill: "forwards"
        }
    );
}

var ShownewButton1 = function(button){
    button.style.opacity = 1;

    button.animate(
        [
            {transform : "translate(-50%,-170%) scale(1)",
                opacity : 1
            },
            {transform : "translate(-50%,-170%) scale(1.1)",
                opacity : 1},
            {transform : "translate(-50%,-170%) scale(1)",
                opacity : 1}
        ],
        {duration : 120,
            fill: "forwards"

        }
    );
}

var ShownewButton2 = function(button){
    button.style.opacity = 1;

    button.animate(
        [
            {transform : "translate(-50%,-50%) scale(1)",
                opacity : 1
            },
            {transform : "translate(-50%,-50%) scale(1.1)",
                opacity : 1
            },
            {transform : "translate(-50%,-50%) scale(1)",
                opacity : 1
            }
        ],
        {duration : 120,
            fill: "forwards"

        }
    );
}

var ShownewButton3 = function(button){
    button.style.opacity = 1;

    button.animate(
        [
            {transform : "translate(-50%,70%) scale(1)",
                opacity : 1
            },
            {transform : "translate(-50%,70%) scale(1.1)",
                opacity : 1
            },
            {transform : "translate(-50%,70%) scale(1)",
                opacity : 1
            }
        ],
        {duration : 120,
            fill: "forwards"
        }
    );
}

var VanishButton1 = function(button){

    button.animate(
        [
            {transform : "translate(-50%,-170%) scale(1)"},
            {transform : "translate(-50%,-170%) scale(1.1)"},
            {transform : "translate(-50%,-170%) scale(1)"},
            {opacity : 0}
        ],
        {duration : 120,
        fill : "forwards"
        }
    );
}

var VanishButton2 = function(button){

    button.animate(
        [
            {transform : "translate(-50%,-50%) scale(1)"},
            {transform : "translate(-50%,-50%) scale(1.1)"},
            {transform : "translate(-50%,-50%) scale(1)"},
            {opacity : 0}
        ],
        {duration : 120,
        fill : "forwards"
        }
    );
}

var VanishButton3 = function(button){

    button.animate(
        [
            {transform : "translate(-50%,70%) scale(1)"},
            {transform : "translate(-50%,70%) scale(1.1)"},
            {transform : "translate(-50%,70%) scale(1)"},
            {opacity : 0}
        ],
        {duration : 120,
        fill : "forwards"
        }
    );
}

/*ロード後実行位置-------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    Check();
});