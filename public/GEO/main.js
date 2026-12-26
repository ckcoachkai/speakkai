(()=>{var bs=typeof document>"u"?null:new URL(document.currentScript?.src||"./main.js",document.baseURI);function rt(n){let e=new URL(n,bs);return e.search=bs.search,e.href}var di=[2,3,5,8],fi=[4,6,8,12,15,20],Wr={hands:!0,face:!0,sound:!0,handDelay:3,faceDelay:8},yt={low:"Lift your hands",in:"Reach wider",face:"Vary your expression"};function Ms(n){let e={...Wr};for(let t of["hands","face","sound"])typeof n?.[t]=="boolean"&&(e[t]=n[t]);return di.includes(n?.handDelay)&&(e.handDelay=n.handDelay),fi.includes(n?.faceDelay)&&(e.faceDelay=n.faceDelay),e}var gn=(n,e)=>(n+e)/2,Vt=(n,e)=>({x:gn(n.x,e.x),y:gn(n.y,e.y)}),mn=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Ss=(n,e)=>n&&n.x>=0&&n.y>=0&&n.x<e.w&&n.y<e.h,Ht=(n,e)=>Ss(n,e)&&n.v>=.62;function ws(n,e,t){if(!t||t.weak||t.coarse||t.cropped||Math.abs(t.yaw)>38||Math.abs(t.pitch)>35||e.overflow||e.unassigned)return null;let i=n.pose,s=i?.[11],r=i?.[12],a=Ht(s,e)&&Ht(r,e)?mn(s,r):0,o=a>=Math.max(32,n.w*1.12)&&a<=n.h*3.4&&Math.abs(s.y-r.y)<a*.48&&Math.abs(gn(s.x,r.x)-n.x)<a*.62,l=o?a:n.w*2.12;if(!o&&(n.w<42||Math.abs(t.yaw)>24||Math.abs(t.roll)>25))return null;let c=o?Vt(s,r):{x:n.x,y:n.y+n.h*.94},h=o?Math.abs(r.x-s.x)/a:1,u=o?(r.y-s.y)*Math.sign(r.x-s.x)/a:0,d=g=>({x:((g.x-c.x)*h+(g.y-c.y)*u)/l,y:((g.y-c.y)*h-(g.x-c.x)*u)/l}),f=.84;if(o&&Ht(i[23],e)&&Ht(i[24],e)){let g=d(Vt(i[23],i[24])).y;g>.84&&g<2.1&&(f=Math.min(1,Math.max(.68,g*.7)))}let p=[];for(let g of n.hands??[]){let x=g.points;if(![0,5,9,17].every(S=>Ss(x?.[S],e)))continue;let w=Vt(Vt(x[0],x[9]),Vt(x[5],x[17]));p.push({p:d(w),wrist:x[0]})}let m=g=>g.y<=f&&Math.abs(g.x)>=.4;if(p.some(g=>m(g.p)))return"open";let y=p.map(g=>g.p);if(y.length===2&&mn(p[0].wrist,p[1].wrist)<l*.065&&(y=[]),y.length<2){if(!o||![15,16].every(x=>Ht(i[x],e)))return null;let g=[i[15],i[16]];if(g.some(x=>mn(x,c)>2.2*l))return null;if(p.length===1){let x=g.map(w=>mn(w,p[0].wrist));if(Math.min(...x)>.31*l)return null;y=[p[0].p,d(g[x[0]<x[1]?1:0])]}else y=g.map(d)}return y.length!==2||y.some(g=>!Number.isFinite(g.x+g.y))?null:y.some(m)?"open":y.every(g=>g.y>f)?"low":"in"}function Ts(n,e,t){if(!e||!n||!t||t.weak||t.coarse||t.covered||t.small||t.cropped||Math.abs(t.yaw)>27||Math.abs(t.pitch)>30||Math.abs(t.roll)>32)return null;let i=m=>gn(n[m+"Left"],n[m+"Right"]);if(i("eyeBlink")>.48)return null;let s=[n.browInnerUp,n.browOuterUpLeft,n.browOuterUpRight,i("browDown"),i("eyeWide"),i("eyeSquint"),i("mouthSmile"),i("mouthFrown"),i("cheekSquint")];if(!s.every(Number.isFinite))return null;let[r,a,o,l,c,h,u,d,f]=s,p=u>=.42||r>=.57||Math.max(a,o)>=.59||c>=.2||l>=.65&&h>=.69||d>=.38||f>=.56;return{values:s,pronounced:p}}var Xr=[.205,.215,.215,.235,.105,.205,.235,.185,.185],ui=class{reset(){this.anchor=null,this.filtered=null,this.at=null,this.pending=null}still(e,t){if(!t)return null;let{values:i,pronounced:s}=t;if(!this.anchor||e-this.at>.7)return this.anchor=i,this.filtered=i,this.at=e,this.pending=null,!s;let r=1-Math.exp(-Math.max(.001,e-this.at)/.115);this.at=e,this.filtered=i.map((o,l)=>this.filtered[l]+r*(o-this.filtered[l]));let a=this.filtered.map((o,l)=>Math.abs(o-this.anchor[l])/Xr[l]).sort((o,l)=>l-o);return s||a[0]>=1||a[0]+a[1]>=1.52?(this.pending??=e,e-this.pending>=.115?(this.anchor=this.filtered,this.pending=null,!1):null):(this.pending=null,!0)}},vn=class{reset(){this.duration=0,this.last=null,this.visible=!1,this.cue=null,this.missing=!1}update(e,t,i){if(this.last!=null&&e-this.last>.65&&this.reset(),t==null){this.missing=!0,(this.last==null||e-this.last>.36)&&(this.visible=!1);return}if(!t){this.reset();return}!this.missing&&this.last!=null&&(this.duration+=e-this.last),this.missing=!1,this.last=e,this.duration+1e-4>=i&&(this.cue=t,this.visible=!0)}},yn=class{constructor(){this.hands=new vn,this.face=new vn,this.motion=new ui,this.reset()}reset(){this.hands.reset(),this.face.reset(),this.motion.reset(),this.last=null,this.person=null,this.segment=null,this.announced=new Set,this.handUnknown=null,this.faceUnknown=null}sample({time:e,id:t,segment:i,cut:s,hands:r,face:a,practice:o},l){if(!Number.isFinite(e)||t==null)return this.reset(),{started:[]};(s||t!==this.person||i!==this.segment||this.last!=null&&(e<=this.last||e-this.last>.7))&&this.reset(),this.person=t,this.segment=i,this.last=e;let c=l.face&&o!=="Neutral";if(l.hands?this.hands.update(e,r==="open"?!1:r,l.handDelay):this.hands.reset(),c){let u=this.motion.still(e,a);this.face.update(e,u&&"face",l.faceDelay)}else this.face.reset(),this.motion.reset();this.handUnknown=l.hands&&r==null?this.handUnknown??e:null,this.faceUnknown=c&&!a?this.faceUnknown??e:null;let h={started:[],id:t};for(let u of["hands","face"]){let d=this[u];d.cue||this.announced.delete(u),d.visible&&(h[u]=d.cue,!this.announced.has(u)&&!d.missing&&(this.announced.add(u),h.started.push(u)))}return h.frameHands=this.handUnknown!=null&&e-this.handUnknown>1.7,h.frameFace=this.faceUnknown!=null&&e-this.faceUnknown>1.7,h}};var pi=new Map;function Be(n){for(let e of n.trim().split(`
`)){let t=e.indexOf("|");t>0&&pi.set(e.slice(0,t).trim(),e.slice(t+1).trim())}}Be(`
Record|录制
EDITED|校订
Highlight words|逐词高亮
Face detail|面部细节
Inspect face regions|查看面部局部数据
Numbers on the mesh match the charts. Lip gap, nose wing width and eye-to-cheek distances use the distance between outer eye corners as 100%. Lip press and pucker are model strengths. Cheek traces show the speaker’s left in purple and right in blue.|网格编号与图表一致。双唇间距、鼻翼间距和眼角至脸颊的距离以两侧外眼角之间的距离为 100%。抿唇与嘟唇表示模型强度。脸颊紫线代表说话者左侧，蓝线代表右侧。
The ear line connects two estimated pose landmarks. Head turns, hair, hands and perspective can hide or shift them. Gaps mean unavailable. These signals cannot measure nostril opening, breathing or feelings.|双耳倾角来自两个姿态关键点。转头、头发、手和拍摄角度都可能造成遮挡或偏移。空白表示数据不可用。这些数据无法测量鼻孔张开程度、呼吸情况或内心感受。
Transcribe whole take|转写整段
Transcribing locally|正在本机转写
Spoken words|跟读文本
Correct words|校订文本
Save words|保存文本
Speech language|录音语言
Draft version|文本版本
Text|文字
Start (s)|起点（秒）
End (s)|终点（秒）
Listen here|听这一段
Save new draft|另存新版本
Pick a word to adjust its text or time. Clear to omit it. Extra words share the interval and can be retimed in the next draft.|点选一个词，修改文字或时间。清空即可略去。可用空格补词，新增的词先共用这段时间，保存后可逐个微调。
New draft saved. Original kept.|已另存新版本，保留原稿。
Invalid edit times.|请检查起止时间，不能超出录像范围或与其他词重叠。
Invalid edits.|请至少保留一个词。
No words found. Listen to the original.|未识别出词语，请听原声。
No usable recording audio.|没有可用的录音。
Invalid word version.|文本版本不可用。
Local transcription failed. Original kept.|本机转写失败，已保留原录像。
Recording in use. Wait a few minutes before recovery.|录像正在使用中，请稍后再恢复。
Stop recording|停止录制
Recordings|录像库
Record a speech|录制演讲
CLEAN VIDEO  +  LIVE ANALYTICS|原始画面和实时分析
Length|时长
Continuous · up to 30 min|连续录制 · 最长 30 分钟
Record your camera and voice on this computer. A fresh take starts at zero.|在本机录制摄像头画面和声音。本次录制从零开始。
Use the workshop picture and its sound. No camera or microphone.|使用工作坊片段的画面和原声。不会打开摄像头或麦克风。
Record with microphone|开启麦克风并录制
Record with clip audio|录制画面和原声
Record without sound|仅录画面
The library keeps your original and readings. After recording, transcribe the whole take or export a 4K MP4. Live word review covers the first 90 s.|原片和分析数据保存在本机录像库。录制后可转写整段，也可导出 4K MP4。实时练习的初稿仅涵盖前 90 秒。
Saved recordings|已保存的录像
Load older|加载更早的录像
Saving in another window|正在另一个窗口处理
Save your edits or press Cancel before closing.|请先保存修改，或点“取消”放弃未保存的修改。
Original|原片
4K dashboard|4K 分析视频
Sound on|开启声音
Dashboard export|导出分析视频
New graphics at 4K. The original camera resolution is preserved.|图表以 4K 重新绘制，原片保留拍摄时的分辨率。
Export 4K MP4|导出 4K MP4
Cancel export|取消导出
Recover recording|恢复录像
Save 4K MP4|另存 4K MP4
Finished exports|已导出的视频
Save original|另存原片
Save analysis|保存分析数据
Local folder|本机文件夹
Discard…|移出录像库…
Move this recording and its exports to the Discarded folder?|将这段录像及导出文件移至“Discarded”文件夹？
Move to Discarded|移入回收文件夹
Keep|保留
Group & 3D|多人和三维
Champions|冠军对比
Hands lowered|双手放低
Wrists close|双腕靠拢
Both wrists up|双腕高于肩
Left wrist up|左腕高于肩
Right wrist up|右腕高于肩
Wide reach|双臂展开
Side reach|侧向伸展
Wrist span|双腕间距
Left reach|左臂伸展
Right reach|右臂伸展
Arm position|手臂位置
Screen left|偏向画面左侧
Screen right|偏向画面右侧
Near center|接近正面
With sound|有声
Video only|无声
Mirrored|镜像
REC · Sound|录制中 · 有声
REC · Video only|录制中 · 无声
Recording duration|录制时长
Recording locally. Stop recording to review and export.|正在本机录制。停止后即可回放和导出。
Saving…|保存中…
Rendering 4K|正在绘制 4K 画面
Finishing MP4|正在生成 MP4
Export canceled. Original kept.|已取消导出，原片已保留。
Saved on this computer|已保存至本机
Partial take. Check the ending before sharing.|录制中断，请先检查结尾。
Interrupted take. Recover it or save the available original.|录制中断。可尝试恢复录像或另存已有原片。
Voice was requested but no sound track was received.|未收到音轨，请检查麦克风并重新录制。
Reading local recordings…|正在读取本机录像…
No recordings yet. Choose Record to keep a speech.|暂无录像。点击“录制”即可保存演讲。
Local operation timed out.|本机处理超时。
The local recording service did not respond.|本机录制服务未响应。
Could not load the selected source.|无法载入所选画面。
Recording needs a current Chrome or Edge browser.|请使用较新的 Chrome 或 Edge 浏览器录制。
This browser cannot record the workshop. Try Chrome or Edge.|此浏览器无法录制演练片段。请使用 Chrome 或 Edge。
No usable video track. Check the source and retry.|未收到可用画面。请检查输入后重试。
No voice track. Retry with a microphone or choose video only.|未找到音轨。请检查麦克风或选择“仅录画面”。
Recording interrupted. The available take was kept.|录制中断，已保留录到的片段。
This recording is closed.|本次录制已结束。
The disk is falling behind. The saved portion is available.|硬盘写入较慢。已保存的片段仍可查看。
No captured video arrived.|未收到视频，请重新录制。
Could not save this take. Check disk space and try again.|保存失败。请检查硬盘空间后重试。
Not enough local space. Keep at least 1 GB free.|硬盘空间不足，请至少保留 1 GB。
Recording file unavailable.|录像文件无法读取。
Recording too short. The source was kept.|录制时间过短。已保留原片。
Invalid recording options.|请重新选择录制设置。
Tracking data unavailable.|暂时无法获取跟踪数据。
Invalid recording packet.|录制数据格式错误。
Incomplete recording packet.|录制数据不完整。
Another export is running.|已有视频正在导出。
Could not start the local renderer.|无法启动本机视频导出。
Export failed. The original is safe. Try again.|导出失败。已保留原片，可重试。
Recording unavailable. Finish the current take first.|请先结束当前录制。
Recording library unavailable.|无法打开录像库。
Wait for the recording to finish.|请先等待录制完成。
Finish the current recording or export first.|请先结束录制或导出。
Recording in use. Wait a minute before recovery.|录像正在使用中，请稍等一分钟再尝试恢复。
Recording time limit reached.|已达到录制时长上限。
Recording size limit reached.|已达到录像大小上限。
Recording packets arrived out of order.|视频数据顺序异常。
Unsupported camera format.|暂不支持此视频格式。
Invalid tracking data.|跟踪数据无效。
Invalid timestamp.|时间数据有误。
Tracking samples arrived out of order.|跟踪数据顺序异常。
Invalid duration.|录像时长有误。
Could not inspect this recording.|无法读取这段录像。
The timing game is fictional. Truth points decrease from 100 to zero as voice and movement peaks separate by 450 ms. It cannot detect a lie. Video frames and optional audio stay on this computer. Practice saves no media. Record keeps a local video, measurements and any draft words you choose to include.|计时游戏仅供娱乐。声音和动作峰值的间隔从 0 增加到 450 毫秒时，游戏分数从 100 降到 0。不能用它测谎。画面和声音只在本机处理。普通练习不保存影音，选择录制才会在本机保留录像、分析数据及可选的转写文字。
LIVE RECORDING|演讲录像
Rehearsal|演练
Camera|摄像头
`);Be(`
Live practice|实时练习
Speech so far|累计分析
Speaker and tracking|演讲者和跟踪标记
Finger shapes|手型
LIVE|实时练习
Ready|就绪
Preparing|准备中
Tracking|跟踪中
Rehearsing|演练中
Finished|已结束
Live Camera|实时练习
Take time|练习用时
Seconds remaining|剩余秒数
Elapsed time|已用时间
Length measured from the start of a fresh take|从本次练习开始计时
Take length|练习时长
10 seconds|10 秒
15 seconds|15 秒
Continuous|不限时
Start camera|开启摄像头
Start rehearsal|开始演练
Finish|结束本次
Restart take|重新开始
Reset the readings and start again with the same source|沿用当前画面来源，清零并重新开始
Mute|静音
Unmute|恢复声音
Camera off|关闭摄像头
Camera idle|摄像头已关
Corners up|嘴角上扬
Collection off|已停止采集
source paused|画面已暂停
Local draft ready|转写完成
Take log → Words|练习记录 → 转写
Draft ready|转写完成
first 90 seconds only|仅前 90 秒
Unsupported spoken language.|不支持所选语种。
Session idle|等待开始
Stop source|停止演练
Save take|保存报告
Camera and practice controls|摄像头和练习设置
Camera source|画面来源
Default camera|默认摄像头
Workshop clip|工作坊片段
Simulate denial|模拟权限被拒
Blank test|空白测试
Microphone|麦克风
Clip audio|片段音频
Clip audio off|片段音频已关
Enable Clip audio before starting|开始前可勾选片段音频
Workshop clip only · Camera and microphone stay off|仅使用演示片段，摄像头和麦克风均保持关闭
Simulated denial. Select Workshop clip to try again.|已模拟拒绝授权。选择“工作坊片段”后重试。
Turn on Clip audio before the next take to measure pauses.|下次开始前勾选片段音频，即可分析停顿。
Choose Clip audio and Word review before starting. The draft appears after Finish.|开始前勾选“片段音频”和“语音转写”。练习结束后可查看转写内容。
Word review|语音转写
Keep up to 90 seconds of sound in memory for a private local word pass after the take|仅在内存中保留前 90 秒音频，结束后在本机转写
Memory only · up to 90 seconds|仅存于内存，最多 90 秒
Local speech model unavailable|本机语音模型不可用
Preview framing|预览取景
Compact|近景
Wide|全景
Mirror|镜像
Practice|练习
Practice expression|练习表情
Free delivery|自由表达
Timing game|节奏游戏
Take log|练习记录
Help|帮助
Live measurements|实时数据
Unmarked speaker preview|演讲者原画面
Measured hands, finger opening, sweep and reach|手部形态、手指张开程度、移动幅度和伸展距离
Separate face mesh from 478 landmarks|由 478 个面部关键点绘制的独立网格
Inspect gesture history|查看手势记录
Inspect expression times|查看表情持续时间
Brief movements · —|短暂动作 · —
Inspect brief movements|查看短暂动作
Breath guide|换气提示
Breath guide on|已开启换气提示
GAME ONLY|仅供游戏
No cue|暂无同步信号
Mic off|麦克风已关
Movement + voice timing|动作与声音的时间差
Review and tag internal pauses|回看并标注句间或句内停顿
Choose a length, then start. Microphone is optional.|选择时长后开始。需要分析声音时，请勾选麦克风。
Save view|保存画面
Save the visible speaker and dashboard as one local PNG|将当前人物和数据面板一起保存为本地 PNG 图片
Save previous take|保存上一次报告
Tag pauses|标注停顿
Recording studio|录像分析
Close|关闭
Take measurements|本次练习数据
Expression|表情
Gestures|手势
Brief movements|短暂动作
Pauses|停顿
Words|转写
Practice guide|练习指南
One take at a time|每次练习单独计时
Choose 10 seconds, 15 seconds or Continuous. Time starts with the first live picture. Finish freezes the readings and disables the feeds. Restart take begins at zero on the same devices. Camera off releases them. Save take writes a local JSON report. Save view exports one dashboard image including the speaker. A restart keeps the last summary available until the next restart or page close.|选择 10 秒、15 秒或不限时。第一帧出现时开始计时。“结束本次”会暂停设备并定格数据。“重新开始”用同一设备从零计时。“关闭摄像头”会释放设备。报告以 JSON 格式保存在本机，保存的画面包含演讲者。重新开始后，可在下次重启或关闭页面前保存上一次报告。
Compact follows the face and visible hands. Wide shows the camera frame. Detection always uses the full image. Mirror changes the preview and the dashboard export. The saved original stays unchanged. Choose a camera after the first permission grant. Turn the camera off to change devices or the microphone.|近景会跟随脸和画面中的手，全景显示完整取景。检测始终使用全画面。镜像会改变预览和导出面板的方向，保留的原始录像不变。首次授权后可选摄像头。切换设备或更改麦克风设置前，先关闭摄像头。
Expression practice|表情练习
The gold mesh uses 478 tracked face landmarks. Choose a stage expression and follow the physical prompts. A match means your visible movements resemble the recipe. The labels describe performance cues. They cannot tell how someone feels. Speech, angle and glasses can shift the result.|金色网格根据 478 个面部关键点绘制。选一个舞台表情，按提示练习。匹配表示可见动作符合该表情的练习要点。说话、角度和眼镜都会影响结果，不能由此判断真实感受。
The three lines show movement strength over six seconds. Free delivery follows corner lift, brow lift and eye narrowing. Choosing a practice pose changes the lines to its main cues. The ring divides stable expression time, excluding unavailable views. Select it for all labels, onset times and durations. A seven-category estimate is kept separately in the take log. A raised lip and tightened lids help distinguish Disgust from a pressed-lip, lowered-brow Anger pose.|三条曲线显示最近六秒的动作强度。自由表达时跟踪嘴角上扬、抬眉和眯眼。选择练习表情后，曲线会切换到对应的关键动作。圆环只统计能看清表情的时间。点击后可查看全部类别、起止时间和时长。练习记录会另列七类模型的估计。练习“厌恶”时可提起上唇、收紧眼睑，练习“愤怒”时可压低眉毛、抿紧嘴唇。
Brief movements are sampled changes with a return toward a nearby baseline. A normal camera can miss short events. Blinking, articulation and head movement can look similar.|短暂动作指在几帧内出现变化后又回到先前状态附近。普通摄像头可能漏掉很短的动作。眨眼、发音和转头也会产生类似变化。
Hands and distance|手势与距离
Each shaped hand connects 21 measured joints. Side labels assume an unmirrored camera signal. Opening is the distance from thumb to little finger in palm widths. Sweep is recent palm travel across the picture. Reach is distance from nose to palm. Span is the distance between two palms. All three use visible face widths.|每只手由 21 个关键点绘成。左右手判断以摄像头原始画面未镜像为前提。张开度表示拇指和小指间距，以掌宽计。移动幅度、鼻尖到掌心的距离、双掌间距都以画面中的脸宽计。
Rehearse half a face width, one width, then two widths, leaving your eyes clear. The finger gap is the projected distance between two fingertips on a 112 px high picture. This is a small-screen check. Actual visibility also depends on audience distance. A cropped or turned hand can interrupt a hold.|从半个脸宽开始，逐步练到一个、两个脸宽，注意别挡住眼睛。指尖间距按画面高度 112 像素折算，可用来检查小屏上的辨识度。现场效果也取决于观众距离。手超出画面或侧转时，计时可能中断。
Voice and breath|声音与换气
Power is recorded level in dBFS. Pitch appears in Hz on periodic sound. Pace counts voiced accents per second across three seconds. Pauses require at least 0.30 s of quiet between supported speech sounds. Their share uses measured audio only. A live quiet stretch becomes a pause only if speech resumes.|音量以 dBFS 表示录音电平。检测到周期性声音时，以赫兹显示音高。节奏统计最近三秒每秒出现的声音重拍。再次说话后，前后有发声且持续至少 0.30 秒的安静时段才计为停顿。占比只按有效音频时长计算。
Tap a pause to describe it yourself. Optional Word review keeps up to 90 seconds of sound in memory for local processing after Finish. Draft punctuation and pitch suggest places to check. Only your tag describes whether you meant to pause or breathe.|点击停顿手动标注。勾选语音转写后，系统会在内存中保留前 90 秒音频，结束时在本机处理。转写标点与音高只提示值得回看的位置。是否有意停顿或换气，由你自己标注。
Breath guide repeats a four-second speaking prompt and one second for a comfortable reset. Use your own rhythm. The app does not measure breathing.|换气提示按说四秒、放松调整一秒循环。请按自己的节奏来，程序不测量呼吸。
Local controls|本机与隐私
`);Be(`
Neutral|自然
Smile|微笑
Surprise|惊讶
Anger|愤怒
Disgust|厌恶
Fear|害怕
Sadness|悲伤
Delight|欣喜
Amusement|忍俊不禁
Laughter|大笑
Wry smile|歪嘴笑
Suppressed smile|忍笑
Worried smile|担忧的笑
Playful wink|俏皮眨眼
Relief|如释重负
Awe|惊叹
Alarm|惊慌
Disbelief|难以置信
Doubt|疑惑
Concern|忧虑
Frustration|懊恼
Grimace|龇牙皱脸
Skepticism|将信将疑
Disapproval|不赞同
Pout|噘嘴
Exasperation|无奈
Mock outrage|佯怒
Sly grin|狡黠的笑
Tensed grin|紧绷的笑
Puffed cheeks|鼓腮
Mixed|混合表情
Brows knit|皱眉
Wink|眨一只眼
Eyes closed|闭眼
Brows up|抬眉
Rounded lips|圆唇
Lips pressed|抿嘴
Eyes narrow|眯眼
Mouth open|张嘴
Parted lips|双唇微张
Eyes wide|睁大眼
Lift lip corners|嘴角上扬
Widen smile|笑得再开一些
Lift brows|抬起眉毛
Raise inner brows|抬高眉头
Draw brows together|眉头向中间靠拢
Narrow eyes|稍微眯眼
Open eyes wider|把眼睛睁大些
Close eyes|闭上眼睛
Close one eye|闭上一只眼
Part lips|双唇微微分开
Lower jaw|下巴放低
Close mouth|合上嘴
Firm lips|收紧嘴唇
Press lips|抿紧嘴唇
Round lips|把嘴唇收圆
Raise upper lip|提起上唇
Lift one side of lip|单侧上唇抬高
Lower corners|嘴角下压
Stretch lips sideways|嘴唇向两边拉开
Pull one corner|拉起一侧嘴角
Lift one brow|挑起一侧眉毛
Puff cheeks|鼓起脸颊
Relax corners|放松嘴角
Relax brow and eyes|放松眉眼
Hold this pose|保持这个表情
Broad smile|笑容幅度
Inner brows|眉头上抬
Brow knit|眉头收紧
Lids shut|闭眼程度
Lips apart|双唇分开
Jaw open|下颌张开
Mouth shut|合嘴
Lip press|抿嘴
Lip rounding|圆唇
Upper lip|上唇上提
One lip up|单侧提唇
Corners down|嘴角下压
Lip stretch|嘴唇横拉
One corner|单侧嘴角
One brow|挑眉
Cheeks|鼓腮
Relaxed lips|嘴唇放松
Relaxed eyes|眉眼放松
`);Be(`
TRACKED TIME|有效跟踪时长
EXPRESSION|表情
CURRENT|当前
Current hold|持续时间
RECENT|最近记录
RECENT · View all|最近记录 · 查看全部
MOVEMENT STRENGTH|动作强度
No measured time yet|暂无有效时长
Start – end|开始 – 结束
Held|时长
Now|现在
Partial view|部分遮挡
No reading|暂无读数
No signal|暂无信号
BACK ROW|后排视角
112 px high|画面高 112 像素
Full picture|完整画面
Ready for a take|准备好就可以开始
HANDS|手部
No hand tracked|未跟踪到手
No hand|未检测到手
Raise a hand|抬手入镜
Waiting|等待中
Moving|移动中
Sweep|移动幅度
Reach|伸展距离
Opening|张开度
Span|双手间距
Finger gap|指尖间距
FACE|面部
No face tracked|未跟踪到面部
One face at a time|请单人入镜
Check face visibility|请确认面部清晰可见
GESTURE HISTORY|手势记录
In frame|完整入镜
No sustained gesture yet|暂无稳定手势
NEXT TAKE|下次试试
Start with hands in the frame|开始时双手放在镜头范围内
Power|音量
Pitch|音高
Pace|节奏
Pause|停顿
INTERNAL PAUSES|发言中的停顿
Of measured audio|按有效音频计算
Waiting for audio|等待音频
Count|次数
Total|总时长
Share|占比
No internal pause yet|暂无停顿
Turn on Mic before starting|开始前可勾选麦克风
Power · Pitch · Pace · Pause|音量 · 音高 · 节奏 · 停顿
Listening|正在听
Audio unavailable|暂无音频
LIVE CAMERA|实时练习
REHEARSAL|演练
WORKSHOP REPLAY|工作坊回放
PRACTICE|练习
DRAFT|转写
GESTURE + WORD|手势与用词
Forearms overlap|前臂在画面中交叉
Wrists near chest|手腕靠近胸前
Arms apart|双臂分开
Near edge|靠近画面边缘
Turn palm forward|掌心转向镜头
Index point|伸出食指
Two fingers|伸出两指
Three fingers|伸出三指
Open hand|手掌张开
Curled fingers|手指弯曲
Hand raised|举手
Hands together|双手靠拢
Open frame|双掌展开
Two hands|双手入镜
Keep the gesture beside your face|手势放在脸旁，别挡住面部
Step back to include your fingertips|后退一点，让指尖完整入镜
Compare crossed and open forearms|比较前臂交叉和打开时的效果
Try one beat farther from your chest|下一个重拍时，双手离胸口远一点
Lift one hand into view|抬起一只手，让它入镜
Frame the idea one face width apart|试着让双手相距一个脸宽
Try a two-width frame|双手拉开两个脸宽
Hold this wide frame through the word|保持这个宽度，说完关键词
Hold this spacing through the word|保持这个间距，说完关键词
Open the V a little wider|两指再分开一些
Keep the index still for one beat|食指保持一拍不动
Compare this with an open hand|试试展开手掌，比较效果
Try half a face width|先移动半个脸宽
Stretch to one face width|试着扩大到一个脸宽
Try a two-width sweep|试着移动两个脸宽
Hold the endpoint for one beat|动作结束时停一拍
Keep the full gesture in view|让手势完整入镜
One speaker at a time|请单人入镜
Right|右手
Left|左手
Brow dip|眉毛下压
Brow lift|抬眉
Eyes widen|睁眼
Lids narrow|眼睑收窄
Mouth closes|合嘴
Mouth opens|张嘴
Corners lower|嘴角下降
Corners lift|嘴角上扬
Lips narrow|嘴唇收窄
Lips widen|嘴唇拉宽
Brows even out|眉毛恢复对称
Uneven brows|眉毛高低变化
Check blink and glasses|留意眨眼和镜片影响
Check articulation|留意发音口型
Check head motion|留意头部动作
Unmarked|未标注
Deliberate|有意停顿
Hesitation|犹豫
Breath|换气
Check phrase|回看语句
Falling pitch|音高下降
Rising pitch|音高上升
Level pitch|音高平稳
Possible sentence break|可能在句末
Possible phrase break|可能在短语之间
Inside a phrase?|停在短语中间了吗？
Possible pitch ending|句末音高可能回落
No supported expression yet. Face the camera and keep your mouth and eyes visible.|暂时无法判断表情。请面向镜头，保持眼睛和嘴部清晰可见。
Keep a clear hand shape for three consecutive tracked samples.|保持手势清晰，连续跟踪三次后会显示记录。
No brief return to baseline detected. Check lighting and keep your head steady.|没有检测到短暂变化后恢复的动作。请检查光线，尽量保持头部稳定。
Turn on Microphone before the next take to measure pauses.|下次开始前勾选麦克风，即可分析停顿。
Try a comfortable breath before the next idea.|下一个观点开始前，自然换一口气。
Try repeating this gap deliberately.|有意重复一次同样长的停顿，比较效果。
Listening locally…|正在本机转写…
Choose Microphone and Word review before starting. The draft appears after Finish.|开始前勾选“麦克风”和“语音转写”。练习结束后可查看转写内容。
Local draft · word times are approximate|本机转写 · 词语时间为估计值
Local draft · first 90 seconds · approximate times|本机转写 · 仅前 90 秒 · 时间为估计值
Showing the latest 100 entries. Save the take for the full log.|此处显示最近 100 条。保存报告可查看全部记录。
Loading local tracking…|正在加载本机跟踪模型…
Finish freezes the readings. Restart take begins at zero.|“结束本次”定格数据，“重新开始”从零计时。
Matching words locally…|正在本机对齐转写…
Collection off · source paused|已停止采集，画面已暂停
Source released|设备已释放
Local draft ready · Take log → Words|转写完成 · 练习记录 → 转写
Save or start again|保存或重新开始
Preparing…|正在准备…
Source off|设备已关闭
Waiting for tracking|等待跟踪
Starting|正在启动
Local JSON prepared · includes measurements and any draft words|本地 JSON 报告已生成，包含测量数据和可用的转写文字
Word review is limited to 90 seconds|语音转写限前 90 秒
No supported words or audio gap|未识别到词语或音频有中断
No local words found|未识别到词语
Draft ready · first 90 seconds only|转写完成 · 仅前 90 秒
Word review canceled|已取消转写
Word review unavailable|转写不可用
Permission denied. Check the camera and microphone permissions, or start without the microphone.|未获授权。请检查浏览器的摄像头和麦克风权限，或关闭麦克风再试。
Camera busy. Close any other app using it, then try again.|摄像头正被占用。请关闭占用它的应用后重试。
Camera or microphone unavailable. Choose another source.|摄像头或麦克风不可用，请选择其他设备。
Source unavailable. Try again.|设备不可用，请重试。
Audio is unavailable in this browser. Start without the microphone.|此浏览器不支持音频分析，请先关闭麦克风再开始。
This browser cannot measure audio. Try without the microphone.|此浏览器暂时无法分析音频，请关闭麦克风后重试。
Camera unavailable. Open the local launcher in a current browser.|摄像头不可用。请使用新版浏览器打开本机启动链接。
Device disconnected. Reconnect and start again.|设备已断开，请重新连接后再开始。
Could not play the local rehearsal.|无法播放本机演练片段。
No new pictures. Check the source and start again.|画面已停止更新，请检查设备后重新开始。
Local service unavailable. Reopen Live practice.|本机服务不可用，请重新打开实时练习。
Local service unavailable.|本机服务不可用。
Another take is open. Finish it first.|另一次练习仍在运行，请先结束。
Tracking session closed. Start a new take.|跟踪已停止，请重新开始。
Invalid sample.|无效采样。
One frame at a time.|请等待上一帧处理完成。
Worker stopped|跟踪进程已停止
Local operation failed. Check media and free space.|本机操作未完成，请检查媒体文件和可用空间。
Local speech model missing.|缺少本机语音模型。
Another phrase review is still finishing.|上一次转写仍在处理中。
Language|界面语言
Spoken language|识别语种
Auto|自动识别
English audio|英语
Mandarin audio|普通话
`);Be(`
LOCAL ONLY|仅在本机
Live Camera →|实时练习 →
Try example|查看示例
＋ Open media|＋ 打开音视频
DELIVERY REVIEW|演讲回看
What stands out|说话时，
when you speak?|哪些细节最突出？
Choose a recording to replay changes in voice, expression and movement alongside the words.|选择一段录音或视频，对照说话内容，回看声音、表情和动作的变化。
Choose a recording|选择音视频
Watch the example →|观看示例 →
Use a single speaker and a continuous shot. Up to 4 GB and 60 minutes. Your playback copy, transcript and reports stay in the local runs folder until you delete them.|建议选用单人连续镜头，文件不超过 4 GB、时长不超过 60 分钟。回放副本、转写和报告保存在本机 runs 文件夹中，可自行删除。
Angles CSV|角度 CSV
Landmark geometry|关键点与角度
Audio recording|音频
Face|面部
Body|身体
Hands|手部
Angles|角度
Trails|轨迹
Hide all|全部隐藏
Show all|全部显示
Play|播放
Back one review frame|后退一帧
Forward one review frame|前进一帧
Playback speed|播放速度
Seek|跳转时间
Level|电平
Compare with a script or phrase|与讲稿或短句对比
Paste a short phrase with several surrounding words, or select a local UTF-8 script. Phrase mode searches the draft near this cue first when matches tie.|粘贴带有少量上下文的短句，或选择本机 UTF-8 文本。多个位置相似时，优先匹配当前时刻附近的句子。
Reference text|参考文本
Enter the intended wording|输入原本想说的话
Reference scope|对比范围
Short phrase|短句
Whole script|整篇讲稿
Load TXT|导入 TXT
Compare|对比
What did you hear?|你听到了什么？
Say the words back before revealing the draft.|先复述听到的内容，再查看转写。
Listen|试听
Reveal words|显示词语
Check context, stress and sounds at normal speed. A wording difference alone cannot establish a pronunciation error.|用正常语速听上下文、重音和发音。用词不同本身不能说明发音有误。
Word replay|逐词回放
Hide text|隐藏文字
Show text|显示文字
Automatic draft · Tap a word to hear it in context at half speed. Check sounds and stress by ear.|自动转写 · 点击词语，以半速听前后文，再核对发音和重音。
Coaching moments|点评时刻
Show moments|查看时刻
Words & delivery|用词与表达
Play line|播放整句
Replay|回放
Inspect 30 fps|逐帧检查 · 30 帧/秒
Save MP4 ↓|保存 MP4 ↓
Overlay MOV ↓|透明叠层 MOV ↓
Motion study|动作观察
Signal coverage & measures|跟踪覆盖率与测量值
Before giving feedback|点评前须知
Eye and shoulder angles measure line tilt in the image, positive clockwise. Elbow angles use the projected arm joints. Gold trails show up to 0.8 s. Points between samples are estimated, hand points use the nearest sample. Speed includes camera motion and tracking jitter. MP4 exports include enabled layers.|眼线和肩线角度按画面倾斜度计算，顺时针为正。肘部角度根据画面中的关节位置计算。金色轨迹最长 0.8 秒。相邻采样间的位置为估计值，手部使用最近的采样。速度可能受运镜和跟踪抖动影响。导出的 MP4 包含已开启的图层。
Speech dashboard|演讲数据面板
Start|起点
Length|时长
s|秒
Use cue|使用当前片段
Choose up to 20 seconds.|选择不超过 20 秒的片段。
Tracked face and gesture dashboard|面部与手势跟踪面板
Play window|播放片段
Dashboard seek|面板播放位置
Coaching view|点评视图
Dashboard file|面板导出格式
1080p dashboard|1080p 数据面板
4K graphics + video|4K 图形与视频
Transparent panel MOV|透明数据面板 MOV
Mesh only MOV|仅网格 MOV
Save export ↓|导出文件 ↓
View|视图
Side analysis|侧边分析
Self-awareness|自我观察
Bluff game · timing only|真假游戏 · 仅按节奏计分
Expression history|表情记录
Action log ↓|动作记录 ↓
Brief facial actions · slow replay|短暂面部动作 · 慢速回放
Short changes can come from speech sounds, blinks or a change of angle. These are review cues only.|短暂变化可能来自发音、眨眼或角度改变，仅供回看。
Expression intervals · click to replay|表情时段 · 点击回放
How to read these signals|如何看懂这些数据
Try three sweeps beside your shoulder. Start with half a face width, then one, then two. Keep your mouth clear and compare the small picture.|在肩旁试三次手势。先移动半个脸宽，再到一个、两个脸宽。避免挡住嘴，比较小画面里的效果。
Outside dashboard window. Select Speech dashboard to return.|已超出片段范围。点击“演讲数据面板”返回。
Select a coaching moment first.|请先选择一个点评时刻。
Press Speech dashboard to scan this cue.|点击“演讲数据面板”分析这个片段。
Enter a valid start and up to 20 seconds.|请设置有效的起点和时长，最长 20 秒。
Tracking each frame locally…|正在本机逐帧跟踪…
No supported brief changes in this window.|片段中未检测到可靠的短暂变化。
Rendering locally…|正在本机渲染…
Highlights|重点时刻
Strength|亮点
Eyes|眼部
Voice|声音
No nearby sample|附近没有采样
Session unavailable. Reopen Speaker Lens.|会话已失效，请重新打开 Speaker Lens。
Reading your recording locally…|正在本机读取音视频…
Session expired.|会话已过期。
Sampled landmarks · Depth is approximate. Use the player for single-frame inspection. Missing points are unknown.|关键点采样 · 深度是估计值。可用播放器逐帧检查。未跟踪到的点没有读数。
No video track.|没有视频轨。
No moments detected. Check signal coverage below and review the recording manually.|未找到可用的点评时刻。请查看下方覆盖率，并手动回放。
30 fps active|已开启 30 帧/秒
Use a shorter UTF-8 text file.|请选择更短的 UTF-8 文本。
Could not read UTF-8 text. Paste the phrase instead.|无法读取 UTF-8 文本，请直接粘贴短句。
Aligned wording|措辞一致
No matching word|没有对应词语
Playback unavailable. Try the saved media in a browser with H.264 and AAC support.|无法播放。请用支持 H.264 和 AAC 的浏览器打开本机媒体文件。
Sampling…|正在采样…
Try again|重试
Rendering…|正在渲染…
Saving…|正在保存…
Cannot play this copy. Check H.264/AAC support or open the saved media locally.|无法播放副本。请检查 H.264 和 AAC 支持，或在本机打开已保存的媒体。
Reset|复位
No visible landmarks at this time|当前没有可见关键点
No motion samples in this recording|录制中没有动作采样
Only visible, tracked points are shown.|仅显示跟踪到的可见关键点。
Drag to rotate · Depth is approximate|拖动旋转 · 深度为估计值
Camera view · 2D|摄像头视角 · 二维
No nearby timed words. Replay the original and ask the speaker for the intended line.|附近没有带时间的转写。请回放原音，询问演讲者原本想说什么。
No qualifying visual change.|没有明显的视觉变化。
No qualifying vocal change.|没有明显的声音变化。
Candidates only. Draft errors, names, numbers, accent, code-switching or a changed script may explain differences. Missing words use nearby timing. Verify by ear before coaching pronunciation.|仅提示值得回听的位置。转写误差、人名、数字、口音、中英切换或改稿都可能造成差异。缺词使用附近时间。点评发音前请先核对原音。
Enter a reference phrase or script.|请输入参考短句或讲稿。
No timed draft available. Listen manually.|没有带时间的转写，请直接回听。
Use a shorter script, under 50,000 characters.|请使用少于 50,000 字符的讲稿。
No comparable words.|没有可对比的词语。
Use a shorter reference or recording.|请缩短参考文本或录音。
Possible omission|可能漏词
Extra draft word|转写可能多出词语
Possible substitution|可能换词
Too few matching words to locate this reliably. Include several surrounding words or check the language.|匹配词太少，无法可靠定位。请加入上下文或核对语言。
Review the candidate differences by ear.|请回听并核对可能的差异。
No wording differences found in this alignment. Pronunciation remains unverified.|本次对齐未发现用词差异，发音仍需回听核对。
Listen blind →|先盲听 →
`);Be(`
Speech review|演讲回顾
BRIEF|短暂动作
VOICE  /  EXPRESSION  /  GESTURE|声音  /  表情  /  手势
HAND OVERLAP|手部遮挡
FACE TRACKED|已跟踪面部
MULTIPLE FACES|检测到多张脸
FACE UNAVAILABLE|未检测到面部
SOURCE TIME|原片时间
FACIAL MOVEMENT|面部动作
LAST 3 SECONDS|最近 3 秒
Brows|眉部
Eye opening|睁眼幅度
Mouth opening|张口幅度
NO SINGLE FACE|请单人入镜
FACE GEOMETRY|面部网格
NO HAND|未检测到手
SMALL VIEW|小画面
FINGER EXTENSION|手指伸展
Index|食指
2 fingers|两指
Middle|中指
Ring|无名指
Little|小指
OUT|伸出
TRACKED SHAPE|跟踪到的形态
Expression signals|表情信号
RANGE %|相对幅度 %
Range in this shot  /  5th–95th pct.|本镜头相对范围  /  第 5 至 95 百分位
SCORE|匹配度
View limited|视野受限
Brow height|眉毛高度
Lip corner lift|嘴角上扬
Mouth width|嘴部宽度
Brow difference|眉毛高度差
Thumb–pinky span|拇指和小指间距
Gesture range|手势幅度
No hand tracked|未跟踪到手
Two-hand span|双手间距
Thumb to pinky|拇指到小指
Sweep  /  last 1 s|移动幅度 / 最近 1 秒
Forearms|前臂
Move beside face|把手移到脸旁
Step back|往后退一步
Try open arms|试试打开双臂
Hold this spacing|保持这个间距
Widen the V|两指再分开一些
Hold through the word|保持手势，说完这个词
Sweep ½ face width|移动半个脸宽
Sweep 1 face width|移动一个脸宽
Hold the finish|到位后停一拍
Include both elbows|让两个手肘都入镜
RETAKE|再练一次
MOVEMENT  /  3 s|动作  /  最近 3 秒
Hand|手部
Head|头部
BLUFF GAME|真假游戏
TIMING POINTS|节奏得分
FACE POINTS|面部关键点
MESH EDGES|网格连线
End of draft|转写结束
No timed words|暂无带时间的转写
SIGNALS|动作信号
POWER|音量
PITCH|音高
PACE|节奏
PAUSE|停顿
QUIET|安静时长
EXPRESSION HISTORY|表情记录
Model scores  /  0 – 100%|模型得分  /  0 – 100%
Last 6 s|最近 6 秒
Waiting for a clear face|请让面部清晰入镜
Share of tracked time|有效时长占比
tracked|有效跟踪
Recent intervals|最近时段
Start – end  /  seconds|起止时间 / 秒
Unavailable|无法判断
Anger-like|愤怒
Disgust-like|厌恶
Fear-like|害怕
Smile-like|微笑
Neutral-like|自然
Sad-like|悲伤
Surprise-like|惊讶
Brows lower|压眉
Brows lift|抬眉
Two fingers out|伸出两指
Index extended|伸出食指
Hand accelerates|手部加速
Mouth widens|嘴唇横向拉宽
Mouth narrows|嘴唇收窄
Between changes|动作间歇
Brows raised|抬眉
Eyes narrowing|眼睛收窄
Brows lowered|压眉
Brows up · eyes wide|抬眉、睁眼
Lip corners raised|嘴角上扬
Smile-like shape|微笑口型
Lips together|双唇闭合
Mouth widened|唇幅变宽
Pitch rise to replay|回听音高上扬
Pitch fall to replay|回听音高下降
Listen for the word that stands out. Try the same contrast on the key word of another line.|听听哪个词最突出，再把同样的音高变化用到下一句的关键词上。
Try looking up before the phrase and again at the end. Which version makes it easier to follow the thought?|分别试试在短语开始前和结束时抬头，哪一种更容易让听众跟上你的思路？
Iris position shifts|虹膜位置变化
Check the camera and notes. Try looking up before the key phrase.|检查镜头和讲稿的位置。试试在说关键词前抬头。
Head angle shifts|头部角度变化
Try turning on a phrase boundary. Does it help the audience follow the transition?|试试在短语之间转头，听众会更容易理解过渡吗？
Steady forward framing|稳定朝前
Check whether this steady moment gives a key line room to land. Try it again on the closing phrase.|看看这个稳定的姿势是否让重点更突出，再用结尾句试一次。
Mouth opening changes|张口幅度变化
Listen for the vowel at this point. Replay once muted to compare the visible emphasis.|先听这里的元音，再静音回放，对比画面中的强调。
Watch the mouth movement silently, then listen for the vowel. Does the change coincide with the emphasis you intended? Try the line once with a longer vowel.|先静音看口型，再听元音。变化是否落在你想强调的位置？试试稍微延长元音再说一次。
Pronunciation replay|发音回听
Listen slowly, then at normal speed. Can a listener identify the word in context? Compare stress and sounds with a trusted example.|先慢速再正常回放。听众能根据上下文辨认这个词吗？对照可靠范例，比较重音和发音。
Sound fell below the local threshold. Listen to both sides of the gap.|录音电平低于局部阈值。请听停顿前后的内容。
Does this break give the previous idea time to land? Record the line with a shorter and a longer pause.|这个停顿能让听众消化前一个观点吗？分别用短停顿和长停顿再录一次。
Check the hand framing|检查手势取景
Hand landmarks appear in six consecutive samples and touch the frame edge in at least one.|连续六次跟踪到手，其中至少一次靠近画面边缘。
Replay the gesture. Would a wider shot make the movement easier to see?|回放这个手势。镜头再宽一些，是否更容易看清？
Shoulder position shifts|肩部位置变化
Compare a planted delivery with a deliberate step on the transition.|试试站定表达，再试着在过渡处迈一步，比较两种效果。
Pitch coverage|音高有效率
Share of 50 ms frames with periodic sound from about 64 to 533 Hz. Music and room noise may interfere.|统计每 50 毫秒内约 64 至 533 赫兹周期性声音的覆盖率。音乐和环境噪声可能影响结果。
Recorded level|录音电平
Middle 80% of periodic frames. Microphone distance and automatic gain can change the recorded level.|取周期性声音中间 80% 的范围。麦克风距离和自动增益会影响电平。
Pitch span|音高范围
Quiet gaps|静音间隔
Face tracked|面部跟踪率
Shoulders tracked|双肩跟踪率
Hands tracked|手部跟踪率
Iris usable|虹膜可测率
Hand points require three consecutive matched samples. Brief real gestures may be missed. Pose wrists are separate estimates.|手部关键点需要连续匹配三次，短暂的手势可能漏掉。手腕位置来自另一组姿态估计。
Single-speaker estimates at up to 8 samples/s. Cuts, zoom, occlusion and lighting can mimic changes. Short events may be missed.|按单人画面每秒最多采样 8 次。切镜、变焦、遮挡和光线变化都会影响结果，短暂动作可能漏掉。
One usable face.|单人面部清晰。
Both shoulders visible.|双肩可见。
At least one hand in a continuous run of 3+ samples. Brief or off-frame hands are unknown.|至少一只手连续跟踪到三次。短暂入镜或画外手势无法判断。
Both eyes pass geometry checks. This cannot measure eye contact.|双眼关键点符合测量条件，无法据此判断是否与观众对视。
Reading media|正在读取媒体
Reading media…|正在读取媒体…
Listening for pauses, pitch and words…|正在分析停顿、音高和词语…
Another clip is being analyzed. Please wait.|正在分析另一段录制，请稍候。
Another local job is in progress.|本机正在处理另一个任务，请稍候。
Analysis in progress.|正在分析，请稍候。
No saved session specified.|未指定已保存的记录。
Invalid dashboard window.|面板时间范围无效。
`);var ce=n=>pi.get(n)??qr.get(n.toUpperCase())??n,Oe=n=>n.replace(/(-?[\d.]+|—)\s+(ms|s|faces|palms|beats\/s|px|wpm|Hz|frames|samples|fps|semitones)(?!\w)/g,(e,t,i)=>t+" "+{ms:"毫秒",s:"秒",faces:"个脸宽",palms:"个掌宽","beats/s":"重拍/秒",px:"像素",wpm:"词/分钟",Hz:"赫兹",frames:"帧",samples:"次采样",fps:"帧/秒",semitones:"半音"}[i]);function Es(n){if(/^\d\d:\d\d\.\d{2}\s+·\s+/.test(n))return n.replace(/^(\d\d:\d\d\.\d{2})\s+·\s+(.+)$/,(t,i,s)=>i+" · "+at(s));let e=ce(n);if(e!==n)return e;if(/^(.+?)\s+(\d+\/\d+|—|[\d.]+ s)$/.test(n)){let[,t,i]=n.match(/^(.+?)\s+(\d+\/\d+|—|[\d.]+ s)$/);if(ce(t)!==t)return ce(t)+" "+Oe(i)}if(/^[\d.]+ s\s{2,}[A-Za-z]/.test(n)){let[,t,i]=n.match(/^([\d.]+ s)\s+(.+)$/);if(ce(i)!==i)return Oe(t)+"  "+ce(i)}if(/^[\d.]+ s face tracked$/.test(n))return Oe(n.replace(" face tracked"," 面部有效"));if(/^[\d.]+ s unavailable$/.test(n))return Oe(n.replace(" unavailable"," 无法跟踪"));if(/^BRIEF\s+\//.test(n))return n.replace("BRIEF","短暂动作");if(/^Place MOV frame 0 at /.test(n)){let t=n.match(/at ([\d.]+) s .*?\(frame (\d+) at 30 fps\)\. End before ([\d.]+) s/);if(t)return"将 MOV 的第 0 帧对齐原片 "+t[1]+" 秒处（30 帧/秒，第 "+t[2]+" 帧），到 "+t[3]+" 秒前结束。按原片显示方向等比缩放，使用直通 Alpha 和正常混合模式。变帧率或低帧率视频请核对同步。"}return/^Enable a visible Face, Body or Hands layer and try again\. /.test(n)?"请开启面部、身体或手部图层后重试。"+ce(n.slice(n.indexOf(". ")+2)):/^Review the candidate differences by ear\. \d+ to replay\.$/.test(n)?"请回听核对 "+n.match(/\d+/)[0]+" 处可能的措辞差异。":/^Eight draft words in /.test(n)?"转写中的 8 个词用时 "+(n.match(/[\d.]+ s/)?.[0]??"").replace("s","秒")+"，仅为局部估计。":/\. Drag or use arrow keys to rotate\.$/.test(n)?at(n.split(". Drag")[0])+"。拖动或使用方向键旋转。":/ in 2D\.$/.test(n)?at(n.replace(" in 2D.",""))+" · 二维":/^Each relative geometry bar/.test(n)?"百分比按当前镜头中第 5 至 95 百分位的变化范围计算，超出时按边界值显示。变化太小、遮挡、侧脸或采样不足时留空。模型得分仅供比较。切镜、镜头移动和说话口型都可能影响结果。转写可能有误。节奏游戏只按动作和声音的时间差计分，不能判断情绪、意图或真假。":/^One speaker in a continuous shot/.test(n)?"建议使用单人连续镜头。请核对原片中的剪辑、其他人声、噪声、光线、取景与跟踪中断。转写和词语时间可能有误。无法据此判断真实情绪、意图、诚实程度或自我认知。":/^Lip corners relative to mouth center/.test(n)?"校正眼线倾斜后，嘴角相对唇部中心的高度变化为双眼中心距的 "+(n.match(/-?\d+% → -?\d+%/)?.[0]??"—")+"。发音也会改变口型。":/^Draft target /.test(n)?"转写中的词语 "+(n.match(/“.*”/)?.[0]??"")+"。识别结果不能判断发音是否准确。":/^Whisper draft \(/.test(n)?"Whisper 自动转写"+(n.match(/\([^)]*\)/)?.[0]??"").replace("(en)","（英语）").replace("(zh)","（中文）")+"。请核对原音和时间，尤其注意人名、口音和语种切换。多人的声音合并处理。":/^Hand landmarks reach the edge/.test(n)?"有 "+n.match(/\d+/)?.[0]+" 次采样的手部关键点靠近画面边缘。指尖位置可能有误，移动统计不含出画的手腕。":/^Share of 50 ms/.test(n)?"统计每 50 毫秒检测到周期性声音的覆盖率。音乐和环境噪声可能影响结果。":/^Sample [\d.]+ s/.test(n)?n.replace("Sample ","采样 ").replace(" s"," 秒").replace("Speed unavailable","无法测量速度").replace("nose","鼻尖").replace("left wrist","左手腕").replace("right wrist","右手腕").replace("hand","手部").replace("% frame width/s","% 画宽/秒"):/^Internal gaps ≥/.test(n)?"发声之间低于 "+(n.match(/-?[\d.]+ dBFS/)?.[0]??"阈值")+" 且至少持续 0.35 秒的间隔。剪辑、换气和噪声会影响计数。":/^Saved on this computer/.test(n)?n.replace("Saved on this computer","本机保存位置").replace("Delete this folder when the review is finished.","回看结束后可自行删除此文件夹。"):/^Draft\s+“/.test(n)?n.replace(/^Draft/,"转写"):/^Reference · |^Automatic draft · /.test(n)?n.replace(/^Reference · /,"原稿 · ").replace(/^Automatic draft · /,"转写 · ").replace(/No matching word$/,"没有对应词语"):/^No qualifying visual change\. No qualifying vocal change/.test(n)?"没有明显的视觉或声音变化。":/^Tag pause \d+$/.test(n)?"标注停顿 "+n.split(" ").at(-1):/^Appro(x|ximately)/.test(n)?n:/^\d+\/\d+ samples\. /.test(n)?n.replace(/^(\d+\/\d+) samples\. (.+)$/,(t,i,s)=>i+" 次采样。"+ce(s)):/^PARTIAL VIEW/.test(n)?n.replace("PARTIAL VIEW","部分遮挡").replace("MOUTH","嘴部").replace("BROWS","眉部").replace("EYES","眼睛").replace("NOSE","鼻子"):/^Broad estimate/.test(n)?n.replace(/^Broad estimate · (.+) at ([\d.]+) s$/,(t,i,s)=>"基础模型 · "+ce(i)+" · "+s+" 秒"):/^Other \d+$/.test(n)?"其他 "+n.slice(6)+" 类":/^All \(/.test(n)?n.replace("All","全部"):/^Fingers ·/.test(n)?Oe(n.replace("Fingers","指尖间距").replaceAll(" at ","，时间 ")):/^Truth \d+%/.test(n)?n.replace("Truth","真").replace("Lie","假"):/^HAND \d/.test(n)?n.replace("HAND","手势").replace("DRAFT","转写"):/^TRUTH\s|^LIE\s/.test(n)?n.replace("TRUTH","真").replace("LIE","假"):/^FRAME\s/.test(n)?n.replace("FRAME","帧"):/^Word overlap/.test(n)?n.replace("Word overlap","词语重合"):/^Fingers \d+ px apart/.test(n)?"指尖相距 "+n.match(/\d+/)[0]+" 像素":/^(\d+) frames\s+·/.test(n)?n.replace(/^(\d+) frames\s+·\s+(\d+) changes\s+·\s+(\d+) with face$/,"$1 帧  ·  $2 处变化  ·  $3 帧检测到面部"):/^(Index|2 fingers)\s+·/.test(n)?n.replace(/^(Index|2 fingers)\s+·\s+/,(t,i)=>(i==="Index"?"食指":"两指")+" · ").replace(/~([\d.]+) s (before|after) (“.*”)$/,(t,i,s,r)=>"比"+r+(s==="before"?"早":"晚")+"约 "+i+" 秒").replace("with ","同步于 "):/^~[\d.]+ s (before|after)/.test(n)?n.replace(/~([\d.]+) s (before|after) (“.*”)$/,(t,i,s,r)=>"比"+r+(s==="before"?"早":"晚")+"约 "+i+" 秒"):/^with “/.test(n)?n.replace("with ","同步于 "):/^(Head|Hand) (\+|and) voice peaks/.test(n)?Oe(n.replace("Head","头部动作").replace("Hand","手势").replace(/ (\+|and) voice peaks/,"与声音峰值").replace(" apart","").replace(" · "," · 相距 ")):/^(\d+) internal pauses/.test(n)?Oe(n.replace("internal pauses","次停顿").replace(" of ","，共 ").replace(" measured audio"," 有效音频")):/^(Saved with placement JSON)/.test(n)?n.replace("Saved with placement JSON in the run folder. Start ","文件和定位说明已保存到分析文件夹，起点 "):/^(\d+)% width\/s/.test(n)?n.replace("% width/s","% 画宽/秒"):/^(.+)  (\d+\/\d+|—)$/.test(n)?n.replace(/^(.+)  (\d+\/\d+|—)$/,(t,i,s)=>ce(i)+"  "+s):/^\d\d:\d\d\.\d{2}\s+/.test(n)?n.replace(/^(\d\d:\d\d\.\d{2}\s+)(.+)$/,(t,i,s)=>i+at(s)):/^(Strength|Hands|Face|Eyes|Body|Voice|Pace|Words)\s+\//i.test(n)?n.replace(/^[A-Z]+/i,t=>ce(t)):/^(Strength|Hands|Face|Eyes|Body|Voice|Pace|Words)\s+·/i.test(n)?n.replace(/^[A-Z]+/i,t=>ce(t)):/^(\d+) face landmarks$/.test(n)?n.replace(" face landmarks"," 个面部关键点"):/landmarks$/.test(n)&&/\d/.test(n)?n.replace(" landmarks"," 个关键点"):/^[\d.]+ s hold/.test(n)?"保持 "+n.replace(" s hold"," 秒"):/^[\d.]+ s quiet gap/.test(n)?"安静 "+n.replace(" s quiet gap"," 秒"):/^Recorded level (rose|fell)/.test(n)?n.replace("Recorded level rose by","录音电平上升").replace("Recorded level fell by","录音电平下降"):/^Iris center shifted/.test(n)?n.replace(/Iris center shifted from (\d+%) to (\d+%).*$/,"虹膜中心从 $1 移至 $2，按画面左侧起算。头部动作也会影响结果。"):/^Nose offset changed/.test(n)?n.replace(/Nose offset changed from ([-\d.]+) to ([-\d.]+).*$/,"鼻尖偏移从 $1 变为 $2，单位为半个眼距。取景和姿态都会影响结果。"):/^Nose stayed near/.test(n)?"连续 "+(n.match(/\d+/)?.[0]??"")+" 次采样中，鼻尖接近两侧外眼角的中点。":/^Lip gap moved/.test(n)?n.replace(/Lip gap moved from (\d+%) to (\d+%).*$/,"双唇间距从外眼角间距的 $1 变为 $2。正常发音也会改变口型。"):/^Shoulder midpoint/.test(n)?"肩部中点移动了画宽的 "+(n.match(/\d+%/)?.[0]??"")+"。请检查镜头是否移动。":/^Middle 80% of periodic frames. Median/.test(n)?"取周期性声音中间 80% 的范围，中位音高为 "+Oe(n.match(/\d+ Hz/)?.[0]??"—")+"。可能存在倍频或半频误差。":/ Hz across adjacent voiced windows/.test(n)?"相邻发声时段的音高为 "+n.split(" Hz")[0]+" 赫兹，请回听核对。":/ recognized words across the whole clip/.test(n)?"全片共识别出 "+n.match(/\d+/)?.[0]+" 个词，计时包括停顿。":/^\d+ hand(s)?$/.test(n)?n.replace(/ hands?/," 只手"):/^(\d+\.\d+|\d+) to [\d.]+ dBFS/.test(n)||n.endsWith(" dBFS")?n.replace(" to "," 至 "):/^(\d+) to replay\.$/.test(n)?n.replace(" to replay."," 处待回听。"):/^[A-Za-z ]+ \d+%$/.test(n)?n.replace(/^(.+) (\d+%)$/,(t,i,s)=>ce(i.trim())+" "+s):/^(.+?)\s+(\d+%|—)$/.test(n)?n.replace(/^(.+?)\s+(\d+%|—)$/,(t,i,s)=>ce(i)+"  "+s):Oe(n.replace(" eye spans"," 倍外眼角间距").replace(" measured audio"," 有效音频").replace(" unavailable"," 无法跟踪").replace(" face tracked"," 面部有效").replace(" tagged"," 已标注").replace(" tracked samples"," 次跟踪采样").replace(" tracking samples / s"," 次跟踪采样/秒").replace(" palm widths open"," 个掌宽的张开度").replace(" face widths swept"," 个脸宽的移动幅度").replace(" face widths apart"," 个脸宽的间距").replace(" PTS"," 点").replace("Gaps ","无法跟踪 ").replace("last ","上次 ").replace("Shoulders ","肩线 ").replace("Eye line ","眼线 ").replace("V GAP  ","指尖间距  ").replace("HOLD  ","保持  ").replace(" %/s"," %/秒").replace("Say one idea","说一个观点").replace("Reset breath","自然换气").replace("peak ","峰值 ").replace(" ms apart"," 毫秒").replace(" Hz"," 赫兹"))}function at(n){if(typeof n!="string"||!n.trim())return n;let e=n.trim(),t=ce(e),i=t!==e?t:Es(e);if(/^(Source released|Collection off · source paused)\s+·\s+/.test(e)){let[,r,a]=e.match(/^(Source released|Collection off · source paused)\s+·\s+(.+)$/);return n.replace(e,()=>ce(r)+" · "+at(a))}let s=/^(Saved on this computer|Draft |Reference ·|Automatic draft ·|Broad estimate|Fingers ·|Truth |Word overlap|Head \+|Hand \+|Head and|Hand and|\d+ frames\s+·|\d+ internal pauses|Sample [\d.]+ s|\d\d:\d\d\.\d+)/.test(e);return t===e&&!s&&/\s+·\s+/.test(e)&&(i=e.split(/\s+·\s+/).map(r=>Es(r)).join(" · ")),i===e&&/^(.+) \d+%$/.test(e)&&(i=e.replace(/^(.+) (\d+%)$/,(r,a,o)=>ce(a.trim())+"  "+o)),n.replace(e,()=>i)}Be(`
Peak|峰值
Quiet now|当前安静
Reset breath|自然换气
Say one idea|说一个观点
Camera|摄像头
Camera view|摄像头视角
No visible landmarks|暂无可见关键点
No motion detected|未检测到动作
Face signal unavailable|面部信号不可用
Three fingers out|伸出三指
Four fingers out|伸出四指
Lips come closer|双唇靠拢
Preparing a local playback copy…|正在生成本机回放副本…
Tracking face, posture and hands…|正在跟踪面部、姿态和手势…
Replay the line in a wider shot. Which word should coincide with the hand movement? Try holding the gesture until the phrase ends.|用更宽的画面回看这句话。手势应该配合哪个词？试着保持手势直到短语结束。
Watch once muted and listen once without the picture. Do the visible change and the vocal emphasis draw attention to the same part of the line?|先静音看一遍，再只听声音。画面上的变化和声音强调的是同一部分吗？
No additional measured change nearby. Listen first and ask which idea the speaker wanted to highlight.|附近没有测到其他明显变化。请先回听，再问演讲者想突出哪个观点。
Timing game only|仅供节奏游戏
Waiting for data|等待数据
Recordings|录像库
`);Be(`
Listen for word boundaries|听清词与词的分界
Listen once without reading. Repeat in two thought groups and compare clarity.|先不看文字听一遍。再分成两个意群重说，比较清晰度。
Can you still hear the key word? Compare another take at a steady microphone distance.|还能听清关键词吗？与麦克风保持固定距离再试一次。
Compared median periodic levels in two half-second windows. Check mic movement and automatic gain.|比较两个半秒时段中周期性声音的电平中位数。请注意麦克风移动和自动增益的影响。
Span narrows|间距缩小
Span widens|间距增大
3D unavailable|三维视图不可用
`);Be(`
Language changed for this page only.|语言仅在当前页面生效。
Analysis in progress.|正在分析，请稍候。
No saved session specified.|没有指定已保存的记录。
Enable Face, Body or Hands.|请开启面部、身体或手部图层。
Chinese font unavailable for export.|缺少用于导出的中文字体。
Export font unavailable.|缺少用于导出的字体。
`);var qr=new Map(Array.from(pi,([n,e])=>[n.toUpperCase(),e]));var Ie=!1;function As(n){Ie=n==="zh",document.documentElement.lang=Ie?"zh-CN":"en";for(let e of document.querySelectorAll("[data-i]"))e.dataset.i||(e.dataset.i=e.textContent),e.textContent=_(e.dataset.i);for(let e of document.querySelectorAll("[data-a]"))e.title=_(e.dataset.a),e.setAttribute("aria-label",e.title);document.title=Ie?"演讲观察室 · SpeakKai":"Speaker Lens · SpeakKai";for(let e of["en","cn"])document.getElementById(e).setAttribute("aria-pressed",String(Ie===(e==="cn")))}var Yr=new Map(`On device|本机处理
Help|帮助
Live coach|实时提醒
Hands|手势
Face|表情
Beeps|提示音
Coaching beeps|练习提示音
Coaching settings|设置练习提醒
Done|完成
Practice bigger gestures|练习把手势做大
Step back so your face, hands and waist are in view.|后退一步，让脸、双手和腰部都入镜。
Keep your waist in view. In a group, tap the speaker you want to coach.|请让腰部入镜。多人练习时，点选需要提醒的演讲者。
One low beep when both hands stay tucked in or low. Lift a hand and reach out toward the audience.|双手一直收在胸前或垂在身侧时，会响一声低音。试着抬起一只手，向观众伸出去。
Two higher beeps after little visible change. Try lifting your eyebrows on an important word.|表情一段时间没有明显变化时，会响两声高音。说到关键词时，试着抬一下眉毛。
Hand cue delay|手势提醒等待时间
Face cue delay|表情提醒等待时间
Test hand cue|测试手势提醒
Test face cue|测试表情提醒
Switch off Beeps for visual cues only. With a live microphone, use headphones to keep the beeps out of your recording.|关掉提示音后，画面仍会提示。使用麦克风录制时，请戴耳机，避免录入提示音。
Lift your hands|把手抬起来
Reach wider|手势再打开些
Vary your expression|让表情有变化
Show both wrists|请让双手入镜
Face the camera|请正对镜头
Wrists in view|已检测到手腕
Show your fingers to track hand shapes|让手指入镜，以便识别手形
Coaching cues|练习提醒记录
Beeps off|提示音已关
Sound unavailable. Visual cues are still on.|暂时无法播放提示音，仍会显示画面提醒。
3D view|三维视角
Camera unavailable. Choose a local video.|无法使用摄像头，请打开本机视频。
Recording is unavailable in this browser.|此浏览器不支持录制。
Video and audio stay on this device.|视频和声音仅在本机处理。
Preparing audio…|正在准备声音…
Opening video…|正在打开视频…
No audio track|无音轨
This browser cannot run tracking. Try a current browser.|当前浏览器不支持跟踪分析，请换用新版浏览器。
Keep recording a little longer before stopping.|请多录一会儿再停止。
The export stopped responding. Try again at 1080p.|导出没有响应，请使用 1080p 重试。
Tracking engine ready. Pose support is limited.|分析功能已就绪，身体姿态跟踪受限。
This video has no audio track. Record the picture only?|这个视频没有音轨。只录制画面吗？
This browser cannot record the source audio. Continue without sound?|当前浏览器无法录制这段声音。要继续无声录制吗？
The selected file is empty. Choose another video.|所选文件为空，请选择其他视频。
Recordings use WebM in this browser.|此浏览器使用 WebM 格式录制。
Audio is unavailable. Play the video without voice analysis.|声音暂不可用，可继续播放视频并查看画面分析。
Audio stopped. You can continue with video only.|声音已中断，可继续进行画面分析。
Start camera|开启摄像头
Open video|打开视频
Close source|关闭画面
Camera off|关闭摄像头
Close video|关闭视频
Microphone|麦克风
Group|多人
Far reach|远距离
Mirror|镜像
Studio|练习室
Live|实时
Video|视频
Finished|已结束
Starting|启动中
Paused|已暂停
Practice solo or together|单人、多人都能练
Fit up to four people in frame. Keep hands in view.|最多同时观察四人。请让双手入镜。
Play|播放
Replay|重播
Pause|暂停
Sound off|声音已关
Sound on|声音已开
Position|视频位置
Continuous|不限时
Take length|练习时长
Restart|重新开始
Finish take|结束练习
Record|录制
Stop recording|停止录制
Recording|录制
Face in 3D|三维面部
Reference|示例模型
Profile estimate|侧面估计
Side contour|侧脸轮廓
Three anchors|三个参考点
Previous shape|沿用本次脸形
Reference shape|标准脸形
Save 3D model|保存三维模型
Drag to turn|拖动旋转
Drag or use arrow keys to rotate|拖动或用方向键旋转
Follow|跟随
Front|正面
Profile|侧面
Three-quarter|斜侧面
Cropped|面部不全
Hand overlap|手部遮挡
Low detail|细节不足
Small face|脸部偏小
Speakers|演讲者
Speaker|演讲者
Separate tracks · shared sound|分人观察 · 共用声音
Tap a speaker · shared sound|点选演讲者 · 共用声音
Expression|表情
Practice target|表情练习目标
Free practice|自由练习
Expression history|表情变化
Gestures|手势
21 points per hand|每只手 21 个点
Hand shapes|手势形态
Voice|声音
Mic off|麦克风已关
Shared audio|共用声音
Power, pitch, pace and pauses|音量、音高、节奏与停顿
Face details & timeline|面部细节与时间记录
Save report|保存数据
Save dashboard|保存分析图
Video size|录制分辨率
Review|回看
Practice with everyone’s permission. Media stays on this device.|请先征得所有入镜者的同意。音视频仅在本机处理。
Credits|技术与许可
How it works|使用说明
Close|关闭
Check tracking engine|检测分析功能
Review recording|回看录制
Cancel|取消
Cancel export|取消导出
Retry export|重新导出
Save original|保存原片
Export|导出
Export canceled. Retry or save your source.|导出已取消。可重新导出或保存原片。
Export failed. Retry at 1080p or keep the original.|导出未成功。请改用 1080p 重试，或保留原片。
Encoding unavailable. Keep the original.|当前浏览器不支持该编码。请保留原片。
Export complete|导出完成
Keep source|保留原片
Recording has stopped. Download the movie before closing.|录制已停止。请在离开前下载视频。
Download|下载
Turn|转头
Nod|仰俯
Tilt|侧倾
Rotation|模型角度
Reference model · no camera|示例模型 · 未使用摄像头
Reference model · rotate to inspect|示例模型 · 可旋转查看
Face landmarks|面部关键点
478 face landmarks|478 个面部关键点
Dim points estimated|暗点为估计值
With front reference|已参考正面
Hold facing forward first|先正对镜头稍作停留
No face in view|未检测到面部
Looking for faces|正在寻找面部
Waiting for camera|等待摄像头
No live reading|暂无读数
No hand in view|未检测到手
Hand in view|手部入镜
Hands in view|双手入镜
Hands unclear|手部不清楚
Other hands unassigned|部分手部归属不明
Limit reached|人数已达上限
Spacing|间距
Spread|手指张幅
Sweep|移动幅度
Tip gap|指尖间距
face widths|个脸宽
palm widths|个掌宽
Near eye closed|近侧眼闭合
Firm expression|眉眼收紧
Open smile|张嘴笑
Smile & squint|笑时眯眼
Movement strength|动作强度
Smiling|嘴角上扬
Brows|眉毛
Opening|张口
Measured|已测
Tracked|可测时长
Missing|不可测
Other|其他
No readings|暂无数据
Time share|时间占比
View limited|角度受限
Turn toward camera|请朝向镜头
Power|音量
Pitch|音高
Pace|节奏
Pauses|停顿
peaks/s|峰/秒
internal pauses|次句间停顿
Speaking gaps|语流内停顿
File audio|视频音轨
Level|电平
Shared across speakers|多人共用声音
Choose microphone before starting|开启前可勾选麦克风
Tracked time|可测时长
Rest|静止
Lip gap|唇间距
Near eye|近侧眼睑
Nose width|鼻翼宽度
Left cheek|左脸颊
Right cheek|右脸颊
Ear tilt|双耳倾角
Brief changes|短时变化
Pause log|停顿记录
No match|未匹配
Mixed|混合
Angles in degrees|角度估计
No sound|无声音
No hands|未检测到手
Movement|动作
Loading face model…|正在加载面部模型…
Loading hand model…|正在加载手部模型…
Loading pose model…|正在加载姿态模型…
Loading on-device tracking…|正在加载本机分析功能…
Ready|已就绪
Camera and microphone are off.|摄像头和麦克风已关闭。
Camera access was blocked. Allow it for this site or open a video.|摄像头权限被拒绝。可在浏览器中允许本站使用或选择本机视频。
Microphone unavailable. Allow it or turn off Microphone, then start again.|麦克风不可用。请允许使用，或取消勾选麦克风后重试。
No camera signal. Check the device or open a video.|没有摄像头信号。检查设备或打开本机视频。
Camera disconnected. The last take is available below.|摄像头已断开。仍可在下方保存本次数据。
Microphone disconnected. Recording stopped.|麦克风已断开。录制已停止。
Tracking could not start. Check the connection or try a current browser.|分析功能未能启动。请检查网络或更新浏览器后重试。
Tracking paused. Restart the source to try again.|分析中断。请重新开启画面后重试。
This browser cannot play that file. Try an H.264 MP4 or open it in Chrome or Edge.|当前浏览器无法播放这个文件。请尝试使用 H.264 编码的 MP4 视频，或在 Chrome 或 Edge 中打开。
Seek starts a new analysis at this position.|从当前播放位置重新分析。
Live sound analysis is unavailable in this browser.|当前浏览器不支持实时声音分析。
Recording needs a compatible browser.|请使用支持录制的浏览器。
Start a new take?|开始新一轮练习？
This clears the current measurements. Save the report first to keep them.|当前数据会重置。如需保留，请先保存数据。
Start over|重新开始
Record without sound?|录制无声视频？
Your microphone is off. Cancel to turn it on before starting the camera.|麦克风已关闭。如需录音，请取消并在开启摄像头前勾选麦克风。
Record silently|录制无声视频
Replace unsaved recording?|替换未保存的录制？
Download the previous video before recording again if you want to keep it.|如需保留上一段视频，请先下载。
Replace|替换
Recording failed. Try 1080p in a current browser.|录制未成功。请在新版浏览器中尝试 1080p。
Recording saved in this tab. Download before leaving.|录制已完成。请在离开前下载。
Finishing recording…|正在完成录制…
Recording stopped at the browser size limit.|已达到浏览器录制大小上限，录制停止。
Graph|图表
Save|保存
Report|数据
Recording in progress|正在录制
Start the camera or open a video first.|请先开启摄像头或打开视频。
Check with group mode off only for solo practice.|单人练习时才可关闭多人模式。
Match|达到
Track|轨迹
Tracking|分析中
One voice track|单一音轨
Camera|摄像头
Decoder unavailable|无法解码
Voice analysis off|声音分析已关
Focus|当前观察
Source|画面
View|视角
Tracking lost|跟踪中断
Waiting|等待中
Current|当前
Recorded without sound|无声录制
Audio included|含音频
No speaker selected|未选演讲者
Angles estimated|角度估计
Observed|可见
Estimated|估计
File playback|本机回放
elapsed|已过
remaining|剩余
Enable the microphone before starting.|开启摄像头前勾选麦克风。
Turn sideways slowly after facing front.|先正对镜头，再慢慢转向侧面。
No microphone signal|无麦克风信号
Tracking engine ready|分析功能已就绪
3D view|三维视角
Keep hands separated|请让手势分开
Shape|形状
Hold|持续
Seconds|秒
Choose video|选择视频
Stop|停止
Front view needed|需要正面视角
Calibration|校准
Step closer for details|靠近镜头可观察细节
Seek to start a new take|拖动进度条会开始新一轮
Video analysis|视频分析
Options|选项
No track|未跟踪
Tap to play|点击播放
New length applies on restart.|下次重新开始时使用新时长。
Room|全场
Settings|设置
Open|打开
Sending nothing|仅本机
Draft|草稿`.split(`
`).map(n=>n.split("|"))),_=n=>n?Ie?Yr.get(n)??at(String(n)):String(n):"",Cs=()=>Ie?[["实时提醒","让双手和腰部入镜。双手持续收在身前或垂得太低时，画面会出现红叉，并响一声低音。在设定的时间内没有明显的表情变化，会出现黄色面部图标，并响两声高音。提醒持续到动作改变，同一次提醒只响一次。画面不清楚时不做判断。点设置图标可调整等待时间和试听。多人练习时，点选需要提醒的演讲者。练习中性表情时不会提示改变表情。使用麦克风时建议戴耳机。"],["先准备好画面","分析在浏览器内运行。第一次需从本站加载模型。只有点击开启后才请求摄像头权限。麦克风默认关闭，录制需要另行点击。所有入镜者都应同意拍摄。"],["远距离和多人","远距离模式会扫描画面中的小区域，再追踪面部。用清晰的高清画面，尽量正面打光。最多四人。每张卡片的小圆点标出此人在画面中的位置。编号只按位置和移动推算，遮挡、交叉和切镜后可能变化。无法确定归属的手势会留空。声音为全场共用。"],["观察转头","开始时正对镜头停一秒，再慢慢转头。三维视图可拖动。跟随视角显示镜头估计的姿态，其他视角仅改变观察方向。转头、仰俯、侧倾都以原始镜头为准。镜像不改变数据。暗点为可能被遮挡或参考正面估计的部分。侧面只显示大致角度范围。蓝、黄、红点分别表示近侧眼、鼻尖和嘴角。亮线为检测到的轮廓，灰色网格仅作参考。完全侧面可能丢失跟踪。"],["如何看数据","面部模型共 478 个点。唇间距、鼻翼宽度和脸颊位置用眼外角间距的百分比表示。近侧眼睑开合以该眼宽度为基准，双耳线来自姿态关键点。角度为度数。单镜头无法精确测量深度或还原看不见的部分。"],["表情和动作","表情为可见的动作组合。练习目标是舞台表演选择，不能判断内心感受。折线为近六秒动作强度，圆环仅计算有效观察时长。斜侧面只保留可靠的近侧眼和嘴部变化。手势要连续出现三帧。手指张幅以掌宽计，扫动和间距以脸宽计。"],["声音和停顿","音量单位是 dBFS，音高是 Hz，节奏为每秒声音重音峰数。仅统计语流中约 0.3 秒以上的安静间隔。可在时间记录中为停顿加标签。"],["保存与退出","摄像头可在练习后关闭。录制会从新一轮开始，将画面与图表合成视频，格式取决于浏览器。支持 WebCodecs 时，在练习结束后生成 MP4，完成前请保持此页面打开。4K 指合成画面尺寸。源画质由摄像头和设备决定。下载后再离开。报告不含视频或原始音频，OBJ 是单帧相对尺寸的面部表面，请妥善保管。"]]:[["Live coach","Keep your hands and waist in view. A red X and one low beep mean both hands have stayed in close or low. An amber face and two higher beeps suggest varying your expression. Each cue sounds once and clears when you change. Missing or unclear tracking does not trigger a warning. Use the sliders button to adjust timing or test the sounds. In a group, select a speaker. The Neutral drill pauses face cues. Use headphones with a microphone."],["Set up the shot","Analysis runs in this browser. The first session loads models from this site. Camera access starts only on request. Microphone and recording are separate choices. Get permission from everyone in the shot."],["Distance and groups","Far reach scans smaller regions of the original frame. Use good front light and a sharp HD picture. Up to four speakers are tracked by position and motion. The dot on each card locates that face in the shot. Numbers may change across cuts, overlaps or crossings. Uncertain hands stay unassigned. Audio describes the room."],["See a turn","Face forward for one second, then turn slowly. Drag the mesh to inspect it. Follow shows the estimated pose. The other views move your viewpoint only. Turn, nod and tilt use unmirrored camera angles. Dim points may be hidden or based on a recent front view. On a profile, the view switches to an angle range. In Follow, blue, yellow and red mark the near eye, nose and mouth. A bright line follows the detected silhouette. The grey mesh is a reference. Full profiles can lose tracking."],["Read the geometry","The face model has 478 landmarks. Lip gap, nose width and cheek positions are percentages of outer eye span. Near eye opening uses its own eye width. Ear tilt uses pose landmarks. A single lens estimates relative depth and cannot measure the hidden side."],["Expressions and gestures","Expression labels describe visible movements. Practice targets are acting choices, not readings of feelings. Lines show movement strength over six seconds. The ring uses tracked time only. Oblique views keep supported eye and lip actions. Hands need three successive observations. Spread uses palm widths. Sweep and spacing use face widths."],["Sound and silence","Power is recorded level in dBFS. Pitch is in Hz. Pace counts vocal peaks per second. Only quiet gaps of about 0.3 seconds or more between voiced sounds count as pauses. Tag them yourself in the timeline."],["Save and leave","Record starts a new take with the dashboard and speaker in one video. On browsers with WebCodecs, the MP4 is drawn after the take. Leave this tab open until it finishes. Formats vary by browser. 4K sets the canvas size. Picture detail depends on the camera. Download before leaving. Reports omit raw audio and video. OBJ saves one estimated face surface in relative units. Keep these files private."]];var $=n=>document.getElementById(n),Rs="speakkai.geo.coach.v1",Ye=(n,e)=>{n.textContent!==e&&(n.textContent=e)},mi=(n,e)=>{n.hidden!==e&&(n.hidden=e)},gi=(n,e=!1)=>e?Ie?n+" 秒后":"After "+n+" seconds":n+(Ie?"秒":"s"),vi=class{constructor(){this.nodes=new Set}unlock(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;(!this.ctx||this.ctx.state==="closed")&&(this.ctx=new e),this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{}}get enabled(){return this.ctx?.state==="running"}play(e){if(!this.enabled)return!1;let t=this.ctx,i=e==="hands",s=t.currentTime+.012;try{for(let r of i?[0]:[0,.168]){let a=s+r,o=a+(i?.166:.096),l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.value=i?440:830,c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(i?.115:.087,a+.012),c.gain.setValueAtTime(i?.115:.087,o-.04),c.gain.linearRampToValueAtTime(0,o),l.connect(c),c.connect(t.destination);let h={tone:l,amp:c,kind:e};this.nodes.add(h),l.onended=()=>{l.disconnect(),c.disconnect(),this.nodes.delete(h)},l.start(a),l.stop(o+.006)}return!0}catch{return this.stop(),!1}}stop(e){for(let t of this.nodes)if(!(e&&t.kind!==e)){try{t.tone.stop(),t.amp.disconnect()}catch{}this.nodes.delete(t)}}close(){this.stop(),this.ctx?.close().catch(()=>{}),this.ctx=null}},xn=class{constructor(e){this.app=e;let t;try{t=JSON.parse(localStorage.getItem(Rs))}catch{}this.options=Ms(t),this.tracker=new yn,this.beeps=new vi,this.queued=new Set,this.bind(),this.reset()}bind(){let e=this.options,t=$("coachDialog");for(let[i,s]of[["watchHands","hands"],["watchFace","face"]])$(i).checked=e[s],$(i).onchange=()=>{e[s]=$(i).checked,this.save(),this.clear(),e[s]&&e.sound&&this.beeps.unlock()};for(let i of["handDelay","faceDelay"])$(i).onchange=()=>{e[i]=Number($(i).value),this.save(),this.clear(),this.update()};$("cueSound").onclick=()=>{e.sound=!e.sound,e.sound?this.beeps.unlock():this.beeps.stop(),this.queued.clear(),this.problem=!1,this.save(),this.update()},$("cueSettings").onclick=()=>{this.clear(),$("testNote").textContent="",t.showModal()},t.addEventListener("close",()=>{this.stopTest(),this.clear()});for(let[i,s]of[["testHands","hands"],["testFace","face"]])$(i).onclick=()=>this.test(s);for(let i of["start","play","restart","rec","yes"])$(i).addEventListener("click",()=>{e.sound&&(e.hands||e.face)&&this.beeps.unlock()},!0);for(let i of["info","confirm","movie"])$(i).addEventListener("beforetoggle",s=>{s.newState==="open"&&this.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&(this.stopTest(),this.clear())}),window.addEventListener("pagehide",()=>this.close())}save(){try{localStorage.setItem(Rs,JSON.stringify(this.options))}catch{}}translate(){for(let[e,t]of[["handDelay",di],["faceDelay",fi]])$(e).replaceChildren(...t.map(i=>new Option(gi(i,!0),String(i)))),$(e).value=String(this.options[e]);this.update(),this.render()}update(){let e=this.options;Ye($("handsTime"),gi(e.handDelay)),Ye($("faceTime"),gi(e.faceDelay)),$("cueSound").setAttribute("aria-pressed",String(e.sound)),$("cueSound").querySelector("use").setAttribute("href",e.sound?"#ic-sound":"#ic-mute");let t=$("cueAudioNote");Ye(t,this.problem?_("Sound unavailable. Visual cues are still on."):""),mi(t,!this.problem||!e.sound||!e.hands&&!e.face)}stopTest(){this.previewSerial=(this.previewSerial||0)+1,clearTimeout(this.testEnd),this.beeps.stop();for(let e of document.querySelectorAll(".coachExample"))e.classList.remove("testing")}async test(e){this.stopTest();let t=this.previewSerial,i=$(e==="hands"?"testHands":"testFace").closest(".coachExample");i.classList.add("testing"),this.testEnd=setTimeout(()=>i.classList.remove("testing"),980);let s=_(yt[e==="hands"?"in":"face"]);if(!this.options.sound){Ye($("testNote"),s+" · "+_("Beeps off"));return}this.beeps.unlock(),this.beeps.enabled||await new Promise(r=>setTimeout(r,140)),!(!this.options.sound||t!==this.previewSerial||!$("coachDialog").open||document.hidden)&&(this.problem=!this.beeps.play(e),Ye($("testNote"),this.problem?_("Sound unavailable. Visual cues are still on."):s),this.update())}clear(){this.tracker.reset(),this.queued.clear(),$("coachDialog").open||this.beeps.stop(),this.current=null,this.noFace=null,clearTimeout(this.expiry),this.expiry=null,this.render()}reset(){this.events=[],this.trimmed=!1,this.lastBeep=-1/0,this.clear()}close(){this.stopTest(),this.clear(),this.beeps.close(),this.problem=!1,this.update()}report(){return{labels:yt,events:this.events.slice(),trimmed:this.trimmed}}render(){let e=this.current,t=e?.group?_("Speaker")+" "+e.id:"";for(let[s,r]of[["cueHands","hands"],["cueFace","face"]]){let a=$(s),o=e?.[r];mi(a,!o),o&&(Ye(a.querySelector("small"),t),Ye(a.querySelector("strong"),_(yt[o])))}let i=e?.frameFace?"Face the camera":e?.frameHands?"Show both wrists":"";mi($("coachFrame"),!i),i&&Ye($("coachFrame"),_(i))}sample(e,t){let i=this.options,s=t.time,r=e.selected;if(!this.app.running||this.app.arming||document.hidden||document.querySelector("dialog[open]")||!i.hands&&!i.face){this.current&&this.clear();return}if(clearTimeout(this.expiry),this.expiry=setTimeout(()=>this.clear(),1050),!r?.visible||!r.cues||e.over){this.tracker.reset(),this.queued.clear(),this.beeps.stop(),this.noFace??=s,this.current={frameFace:s-this.noFace>1.7&&!e.over},this.render();return}this.noFace=null,(this.current?.id!==r.id||t.cut)&&(this.queued.clear(),this.beeps.stop());let a=this.current=this.tracker.sample({time:s,id:r.id,segment:r.model?.segment,cut:t.cut,hands:r.cues.hands,face:r.cues.face,practice:e.practice},i);a.group=e.count>1;for(let o of["hands","face"])a[o]||(this.queued.delete(o),this.beeps.stop(o));for(let o of a.started)this.events.push({t:Math.round(s*1e3)/1e3,speaker:r.id,cue:a[o],heldFor:o==="hands"?i.handDelay:i.faceDelay}),this.events.length>1200&&(this.events.splice(0,200),this.trimmed=!0),i.sound&&this.queued.add(o);if(i.sound&&this.queued.size&&s-this.lastBeep>=1.05){let o=[...this.queued].find(l=>a[l]&&!this.tracker[l].missing);if(o){this.queued.delete(o),this.lastBeep=s;let l=!this.beeps.play(o);this.problem!==l&&(this.problem=l,this.update())}}this.render()}};var xt=typeof OffscreenCanvas=="function"&&typeof Worker=="function";function Is(){if(xt)return new Worker(rt("detector.js"));let n=document.createElement("script"),{port1:e,port2:t}=new MessageChannel;return n.src=rt("detector.js"),n.detectorPort=e,n.onload=()=>n.remove(),n.onerror=()=>t.onerror?.(Error("detector unavailable")),t.terminate=()=>{n.remove(),e.ended=!0,e.dispose?.(),e.close(),t.close()},document.head.append(n),t}var Si=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},b=(n,e,t)=>(Si(n,e,"read from private field"),t?t.call(n):e.get(n)),Pe=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Le=(n,e,t,i)=>(Si(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),$r=(n,e,t,i)=>({set _(s){Le(n,e,s,t)},get _(){return b(n,e,i)}}),pe=(n,e,t)=>(Si(n,e,"access private method"),t),W=new Uint8Array(8),ke=new DataView(W.buffer),ne=n=>[(n%256+256)%256],Y=n=>(ke.setUint16(0,n,!1),[W[0],W[1]]),Zr=n=>(ke.setInt16(0,n,!1),[W[0],W[1]]),Ls=n=>(ke.setUint32(0,n,!1),[W[1],W[2],W[3]]),C=n=>(ke.setUint32(0,n,!1),[W[0],W[1],W[2],W[3]]),Kr=n=>(ke.setInt32(0,n,!1),[W[0],W[1],W[2],W[3]]),qt=n=>(ke.setUint32(0,Math.floor(n/2**32),!1),ke.setUint32(4,n,!1),[W[0],W[1],W[2],W[3],W[4],W[5],W[6],W[7]]),wi=n=>(ke.setInt16(0,2**8*n,!1),[W[0],W[1]]),Fe=n=>(ke.setInt32(0,2**16*n,!1),[W[0],W[1],W[2],W[3]]),yi=n=>(ke.setInt32(0,2**30*n,!1),[W[0],W[1],W[2],W[3]]),Se=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Mn=n=>n&&n[n.length-1],Ti=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},ze=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Ds=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},Ns=Ds(0),Us=n=>[Fe(n[0]),Fe(n[1]),yi(n[2]),Fe(n[3]),Fe(n[4]),yi(n[5]),Fe(n[6]),Fe(n[7]),yi(n[8])];var bt=n=>n>=0&&n<2**32,ie=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Q=(n,e,t,i,s)=>ie(n,[ne(e),Ls(t),i??[]],s),Jr=n=>{let e=512;return n.fragmented?ie("ftyp",[Se("iso5"),C(e),Se("iso5"),Se("iso6"),Se("mp41")]):ie("ftyp",[Se("isom"),C(e),Se("isom"),n.holdsAvc?Se("avc1"):[],Se("mp41")])},xi=n=>({type:"mdat",largeSize:n});var jr=(n,e,t=!1)=>ie("moov",null,[Qr(e,n),...n.map(i=>ea(i,e)),t?Pa(n):null]),Qr=(n,e)=>{let t=ze(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=Ti(a.samples);return o.presentationTimestamp+o.duration})),Mi),i=Math.max(...e.map(a=>a.id))+1,s=!bt(n)||!bt(t),r=s?qt:C;return Q("mvhd",+s,0,[r(n),r(n),C(Mi),r(t),Fe(1),wi(1),Array(10).fill(0),Us(Ns),Array(24).fill(0),C(i)])},ea=(n,e)=>ie("trak",null,[ta(n,e),na(n,e)]),ta=(n,e)=>{let t=Ti(n.samples),i=ze(t?t.presentationTimestamp+t.duration:0,Mi),s=!bt(e)||!bt(i),r=s?qt:C,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?Ds(n.info.rotation):n.info.rotation:a=Ns,Q("tkhd",+s,3,[r(e),r(e),C(n.id),C(0),r(i),Array(8).fill(0),Y(0),Y(0),wi(n.info.type==="audio"?1:0),Y(0),Us(a),Fe(n.info.type==="video"?n.info.width:0),Fe(n.info.type==="video"?n.info.height:0)])},na=(n,e)=>ie("mdia",null,[ia(n,e),sa(n.info.type==="video"?"vide":"soun"),ra(n)]),ia=(n,e)=>{let t=Ti(n.samples),i=ze(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!bt(e)||!bt(i),r=s?qt:C;return Q("mdhd",+s,0,[r(e),r(e),C(n.timescale),r(i),Y(21956),Y(0)])},sa=n=>Q("hdlr",0,0,[Se("mhlr"),Se(n),C(0),C(0),C(0),Se("mp4-muxer-hdlr",!0)]),ra=n=>ie("minf",null,[n.info.type==="video"?aa():oa(),la(),ua(n)]),aa=()=>Q("vmhd",0,1,[Y(0),Y(0),Y(0),Y(0)]),oa=()=>Q("smhd",0,0,[Y(0),Y(0)]),la=()=>ie("dinf",null,[ca()]),ca=()=>Q("dref",0,0,[C(1)],[ha()]),ha=()=>Q("url ",0,1),ua=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return ie("stbl",null,[da(n),Ta(n),Ea(n),Aa(n),Ca(n),Ra(n),e?Ia(n):null])},da=n=>Q("stsd",0,0,[C(1)],[n.info.type==="video"?fa(Oa[n.info.codec],n):Ma(za[n.info.codec],n)]),fa=(n,e)=>ie(n,[Array(6).fill(0),Y(1),Y(0),Y(0),Array(12).fill(0),Y(e.info.width),Y(e.info.height),C(4718592),C(4718592),C(0),Y(1),Array(32).fill(0),Y(24),Zr(65535)],[Ba[e.info.codec](e),e.info.decoderConfig.colorSpace?va(e):null]),pa={bt709:1,bt470bg:5,smpte170m:6},ma={bt709:1,smpte170m:6,"iec61966-2-1":13},ga={rgb:0,bt709:1,bt470bg:5,smpte170m:6},va=n=>ie("colr",[Se("nclx"),Y(pa[n.info.decoderConfig.colorSpace.primaries]),Y(ma[n.info.decoderConfig.colorSpace.transfer]),Y(ga[n.info.decoderConfig.colorSpace.matrix]),ne((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),ya=n=>n.info.decoderConfig&&ie("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),xa=n=>n.info.decoderConfig&&ie("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),_a=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Q("vpcC",1,0,[ne(i),ne(s),ne(o),ne(2),ne(2),ne(2),Y(0)])},ba=()=>{let t=(1<<7)+1;return ie("av1C",[t,0,0,0])},Ma=(n,e)=>ie(n,[Array(6).fill(0),Y(1),Y(0),Y(0),C(0),Y(e.info.numberOfChannels),Y(16),Y(0),Y(0),Fe(e.info.sampleRate)],[Va[e.info.codec](e)]),Sa=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Q("esds",0,0,[C(58753152),ne(32+e.byteLength),Y(1),ne(0),C(75530368),ne(18+e.byteLength),ne(64),ne(21),Ls(0),C(130071),C(130071),C(92307584),ne(e.byteLength),...e,C(109084800),ne(1),ne(2)])},wa=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),t=s.getInt16(14,!0)}return ie("dOps",[ne(0),ne(n.info.numberOfChannels),Y(e),C(n.info.sampleRate),wi(t),ne(0)])},Ta=n=>Q("stts",0,0,[C(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[C(e.sampleCount),C(e.sampleDelta)])]),Ea=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Q("stss",0,0,[C(e.length),e.map(([t])=>C(t+1))])},Aa=n=>Q("stsc",0,0,[C(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[C(e.firstChunk),C(e.samplesPerChunk),C(1)])]),Ca=n=>Q("stsz",0,0,[C(0),C(n.samples.length),n.samples.map(e=>C(e.size))]),Ra=n=>n.finalizedChunks.length>0&&Mn(n.finalizedChunks).offset>=2**32?Q("co64",0,0,[C(n.finalizedChunks.length),n.finalizedChunks.map(e=>qt(e.offset))]):Q("stco",0,0,[C(n.finalizedChunks.length),n.finalizedChunks.map(e=>C(e.offset))]),Ia=n=>Q("ctts",0,0,[C(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[C(e.sampleCount),C(e.sampleCompositionTimeOffset)])]),Pa=n=>ie("mvex",null,n.map(La)),La=n=>Q("trex",0,0,[C(n.id),C(1),C(0),C(0),C(0)]),Ps=(n,e)=>ie("moof",null,[Da(n),...e.map(Na)]),Da=n=>Q("mfhd",0,0,[C(n)]),Fs=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},Na=n=>ie("traf",null,[Ua(n),Fa(n),ka(n)]),Ua=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Fs(t)};return Q("tfhd",0,e,[C(n.id),C(i.duration),C(i.size),C(i.flags)])},Fa=n=>Q("tfdt",1,0,[qt(ze(n.currentChunk.startTimestamp,n.timescale))]),ka=n=>{let e=n.currentChunk.samples.map(m=>m.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(m=>m.size),i=n.currentChunk.samples.map(Fs),s=n.currentChunk.samples.map(m=>ze(m.presentationTimestamp-m.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],h=r.size>1,u=a.size>1,d=!c&&o.size>1,f=l.size>1||[...l].some(m=>m!==0),p=0;return p|=1,p|=4*+c,p|=256*+h,p|=512*+u,p|=1024*+d,p|=2048*+f,Q("trun",1,p,[C(n.currentChunk.samples.length),C(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?C(i[0]):[],n.currentChunk.samples.map((m,y)=>[h?C(e[y]):[],u?C(t[y]):[],d?C(i[y]):[],f?Kr(s[y]):[]])])};var Oa={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},Ba={avc:ya,hevc:xa,vp9:_a,av1:ba},za={aac:"mp4a",opus:"Opus"},Va={aac:Sa,opus:wa},ou=Symbol("isTarget"),Ha=class{};var ot,_t,Ga=class{constructor(){this.pos=0,Pe(this,ot,new Uint8Array(8)),Pe(this,_t,new DataView(b(this,ot).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){b(this,_t).setUint32(0,n,!1),this.write(b(this,ot).subarray(0,4))}writeU64(n){b(this,_t).setUint32(0,Math.floor(n/2**32),!1),b(this,_t).setUint32(4,n,!1),this.write(b(this,ot).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)b(this,_t).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(b(this,ot));n.length%8!==0&&this.write(b(this,ot).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};ot=new WeakMap;_t=new WeakMap;var Wa,_n,_i,Xa,qa,Ya;Wa=new WeakMap;_n=new WeakMap;_i=new WeakMap;Xa=new WeakMap;qa=new WeakSet;Ya=function(n){let e=b(this,_n).byteLength;for(;e<n;)e*=2;if(e===b(this,_n).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(b(this,_i),0),Le(this,_n,t),Le(this,_i,i)};var $a=2**24,Za=2,Wt,lt,Gt,Ve,xe,Sn,bi,Ei,ks,Ai,Os,Xt,wn,Ka=class extends Ga{constructor(n){super(),Pe(this,Sn),Pe(this,Ei),Pe(this,Ai),Pe(this,Xt),Pe(this,Wt,void 0),Pe(this,lt,[]),Pe(this,Gt,void 0),Pe(this,Ve,void 0),Pe(this,xe,[]),Le(this,Wt,n),Le(this,Gt,n.options?.chunked??!1),Le(this,Ve,n.options?.chunkSize??$a)}write(n){b(this,lt).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(b(this,lt).length===0)return;let n=[],e=[...b(this,lt)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],s=e[t];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of b(this,lt))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);b(this,Gt)?(pe(this,Sn,bi).call(this,t.data,t.start),pe(this,Xt,wn).call(this)):b(this,Wt).options.onData?.(t.data,t.start)}b(this,lt).length=0}finalize(){b(this,Gt)&&pe(this,Xt,wn).call(this,!0)}};Wt=new WeakMap;lt=new WeakMap;Gt=new WeakMap;Ve=new WeakMap;xe=new WeakMap;Sn=new WeakSet;bi=function(n,e){let t=b(this,xe).findIndex(o=>o.start<=e&&e<o.start+b(this,Ve));t===-1&&(t=pe(this,Ai,Os).call(this,e));let i=b(this,xe)[t],s=e-i.start,r=n.subarray(0,Math.min(b(this,Ve)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(pe(this,Ei,ks).call(this,i,a),i.written[0].start===0&&i.written[0].end===b(this,Ve)&&(i.shouldFlush=!0),b(this,xe).length>Za){for(let o=0;o<b(this,xe).length-1;o++)b(this,xe)[o].shouldFlush=!0;pe(this,Xt,wn).call(this)}r.byteLength<n.byteLength&&pe(this,Sn,bi).call(this,n.subarray(r.byteLength),e+r.byteLength)};Ei=new WeakSet;ks=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Ai=new WeakSet;Os=function(n){let t={start:Math.floor(n/b(this,Ve))*b(this,Ve),data:new Uint8Array(b(this,Ve)),written:[],shouldFlush:!1};return b(this,xe).push(t),b(this,xe).sort((i,s)=>i.start-s.start),b(this,xe).indexOf(t)};Xt=new WeakSet;wn=function(n=!1){for(let e=0;e<b(this,xe).length;e++){let t=b(this,xe)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)b(this,Wt).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);b(this,xe).splice(e--,1)}}};var Mi=1e3,Ja=["avc","hevc","vp9","av1"],ja=["aac","opus"];var Qa=["strict","offset","cross-track-offset"],k,j,Bs,bn,Yt,Mt,zs,Ci,Vs,eo,to,Hs,no,io,so,ro,Gs,Ws,ao,oo,Xs,qs,lo,co,ho,uo,Ys,$s,Zs,Ks,Js,js,Tn,En,fo,po;k=new WeakMap;j=new WeakMap;Bs=new WeakMap;bn=new WeakMap;Yt=new WeakMap;Mt=new WeakMap;zs=new WeakMap;Ci=new WeakMap;Vs=new WeakMap;eo=new WeakMap;to=new WeakMap;Hs=new WeakMap;no=new WeakSet;io=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Ha))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Ja.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!ja.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!Qa.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};so=new WeakSet;ro=function(){if(b(this,j).writeBox(Jr({holdsAvc:b(this,k).video?.codec==="avc",fragmented:b(this,k).fastStart==="fragmented"})),Le(this,Bs,b(this,j).pos),b(this,k).fastStart==="in-memory")Le(this,bn,xi(!1));else if(b(this,k).fastStart!=="fragmented"){if(typeof b(this,k).fastStart=="object"){let n=pe(this,Gs,Ws).call(this);b(this,j).seek(b(this,j).pos+n)}Le(this,bn,xi(!0)),b(this,j).writeBox(b(this,bn))}pe(this,Tn,En).call(this)};Gs=new WeakSet;Ws=function(){if(typeof b(this,k).fastStart!="object")return;let n=0,e=[b(this,k).fastStart.expectedVideoChunks,b(this,k).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};ao=new WeakSet;oo=function(){if(b(this,k).video&&Le(this,Yt,{id:1,info:{type:"video",codec:b(this,k).video.codec,width:b(this,k).video.width,height:b(this,k).video.height,rotation:b(this,k).video.rotation??0,decoderConfig:null},timescale:b(this,k).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),b(this,k).audio&&(Le(this,Mt,{id:b(this,k).video?2:1,info:{type:"audio",codec:b(this,k).audio.codec,numberOfChannels:b(this,k).audio.numberOfChannels,sampleRate:b(this,k).audio.sampleRate,decoderConfig:null},timescale:b(this,k).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),b(this,k).audio.codec==="aac")){let n=pe(this,Xs,qs).call(this,2,b(this,k).audio.sampleRate,b(this,k).audio.numberOfChannels);b(this,Mt).info.decoderConfig={codec:b(this,k).audio.codec,description:n,numberOfChannels:b(this,k).audio.numberOfChannels,sampleRate:b(this,k).audio.sampleRate}}};Xs=new WeakSet;qs=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};lo=new WeakSet;co=function(n,e,t,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,h=pe(this,Ys,$s).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:ze(c,n.timescale)}};ho=new WeakSet;uo=function(n,e){b(this,k).fastStart!=="fragmented"&&n.samples.push(e);let t=ze(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=ze(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,b(this,k).fastStart!=="fragmented"){let a=Mn(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=Mn(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,b(this,k).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:ze(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(b(this,k).fastStart==="fragmented"){let r=b(this,Yt)??b(this,Mt),a=b(this,k).minFragmentDuration??1;n===r&&e.type==="key"&&s>=a&&(i=!0,pe(this,Js,js).call(this))}else i=s>=.5}i&&(n.currentChunk&&pe(this,Zs,Ks).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};Ys=new WeakSet;$s=function(n,e,t){let i=b(this,k).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(b(this,k).firstTimestampBehavior==="offset"||b(this,k).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;b(this,k).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(b(this,Yt)?.firstDecodeTimestamp??1/0,b(this,Mt)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Zs=new WeakSet;Ks=function(n){if(b(this,k).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),b(this,Ci).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Mn(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),b(this,k).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=b(this,j).pos;for(let e of n.currentChunk.samples)b(this,j).write(e.data),e.data=null;pe(this,Tn,En).call(this)}};Js=new WeakSet;js=function(n=!0){if(b(this,k).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[b(this,Yt),b(this,Mt)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=$r(this,Vs)._++;if(t===1){let o=jr(e,b(this,zs),!0);b(this,j).writeBox(o)}let i=b(this,j).pos,s=Ps(t,e);b(this,j).writeBox(s);{let o=xi(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=b(this,j).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=b(this,j).measureBox(o)+l),o.size=c,b(this,j).writeBox(o)}for(let o of e){o.currentChunk.offset=b(this,j).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)b(this,j).write(l.data),l.data=null}let r=b(this,j).pos;b(this,j).seek(b(this,j).offsets.get(s));let a=Ps(t,e);b(this,j).writeBox(a),b(this,j).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),b(this,Ci).push(o.currentChunk),o.currentChunk=null;n&&pe(this,Tn,En).call(this)};Tn=new WeakSet;En=function(){b(this,j)instanceof Ka&&b(this,j).flush()};fo=new WeakSet;po=function(){if(b(this,Hs))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};async function Qs(n,e){if(!self.VideoEncoder||!self.VideoFrame||e&&(!self.AudioEncoder||!self.AudioData))return null;let t=n*9/16;try{let i=e?{codec:"mp4a.40.2",sampleRate:e,numberOfChannels:1,bitrate:128e3}:null;if(i&&!(await AudioEncoder.isConfigSupported(i)).supported)return null;for(let s of n===3840?["640033","4d0033","420033"]:["64002a","4d002a","42002a"]){let r={codec:"avc1."+s,width:n,height:t,framerate:25,bitrate:n===3840?21e6:74e5,latencyMode:"realtime",avc:{format:"avc"}};if((await VideoEncoder.isConfigSupported(r)).supported)return{video:r,audio:i}}}catch{}return null}var te=(n,e,t)=>Math.max(e,Math.min(t,n));/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yi=0,$i=1,Zi=2,Ki=3,Ji=4,ji=5,Qi=6,es=7;var ts=300;var Fi=1e3,Zt=1001,ki=1002;var ur=1006;var dr=1008;var fr=1009;var pr=1023;var Jt=2300,Dn=2301,Pn=2302,Oi=2400,Bi=2401,zi=2402;var ns="",Te="srgb",Vi="srgb-linear",Hi="linear",Ln="srgb";var Kt=2e3,Gi=2001;var jt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},he=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vu=Math.PI/180,mo=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(he[n&255]+he[n>>8&255]+he[n>>16&255]+he[n>>24&255]+"-"+he[e&255]+he[e>>8&255]+"-"+he[e>>16&15|64]+he[e>>24&255]+"-"+he[t&63|128]+he[t>>8&255]+"-"+he[t>>16&255]+he[t>>24&255]+he[i&255]+he[i>>8&255]+he[i>>16&255]+he[i>>24&255]).toLowerCase()}function Z(n,e,t){return Math.max(e,Math.min(t,n))}function go(n,e){return(n%e+e)%e}function Ri(n,e,t){return(1-t)*n+t*e}var Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Z(this.x,e.x,t.x),this.y=Z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Z(this.x,e,t),this.y=Z(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Z(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Z(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],m=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||l!==d||c!==f||h!==p){let y=1-o,g=l*d+c*f+h*p+u*m,x=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let T=Math.sqrt(w),M=Math.atan2(T,g*x);y=Math.sin(y*M)/T,o=Math.sin(o*M)/T}let S=o*x;if(l=l*y+d*S,c=c*y+f*S,h=h*y+p*S,u=u*y+m*S,y===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Z(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(er.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(er.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Z(this.x,e.x,t.x),this.y=Z(this.y,e.y,t.y),this.z=Z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Z(this.x,e,t),this.y=Z(this.y,e,t),this.z=Z(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Z(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ii.copy(this).projectOnVector(e),this.sub(Ii)}reflect(e){return this.sub(Ii.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Z(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ii=new O,er=new ve,B=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],m=s[0],y=s[3],g=s[6],x=s[1],w=s[4],S=s[7],T=s[2],M=s[5],E=s[8];return r[0]=a*m+o*x+l*T,r[3]=a*y+o*w+l*M,r[6]=a*g+o*S+l*E,r[1]=c*m+h*x+u*T,r[4]=c*y+h*w+u*M,r[7]=c*g+h*S+u*E,r[2]=d*m+f*x+p*T,r[5]=d*y+f*w+p*M,r[8]=d*g+f*S+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(s*c-h*i)*m,e[2]=(o*i-s*a)*m,e[3]=d*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-o*t)*m,e[6]=f*m,e[7]=(i*l-c*t)*m,e[8]=(a*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pi.makeScale(e,t)),this}rotate(e){return this.premultiply(Pi.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pi=new B;function Wi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var tr={};function Xi(n){n in tr||(tr[n]=!0,console.warn(n))}var nr=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ir=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vo(){let n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ln&&(s.r=Ge(s.r),s.g=Ge(s.g),s.b=Ge(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ln&&(s.r=At(s.r),s.g=At(s.g),s.b=At(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Hi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:e,whitePoint:i,transfer:Hi,toXYZ:nr,fromXYZ:ir,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:e,whitePoint:i,transfer:Ln,toXYZ:nr,fromXYZ:ir,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),n}var we=vo();function Ge(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function At(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var St,Nn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{St===void 0&&(St=Wi("canvas")),St.width=e.width,St.height=e.height;let s=St.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=St}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wi("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ge(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ge(t[i]/255)*255):t[i]=Ge(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yo=0,Un=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Li(s[a].image)):r.push(Li(s[a]))}else r=Li(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Li(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nn.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xo=0,Di=new O,Ct=class n extends jt{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zt,s=Zt,r=ur,a=dr,o=pr,l=fr,c=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=is(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Di).x}get height(){return this.source.getSize(Di).y}get depth(){return this.source.getSize(Di).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ts)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case Zt:e.x=e.x<0?0:1;break;case ki:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case Zt:e.y=e.y<0?0:1;break;case ki:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=ts;Ct.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,m,y){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,m,y)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,m,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/wt.setFromMatrixColumn(e,0).length(),r=1/wt.setFromMatrixColumn(e,1).length(),a=1/wt.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-m*c,t[9]=-o*l,t[2]=m-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,m=c*u;t[0]=d+m*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=m+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,m=c*u;t[0]=d-m*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=m-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,m=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+m,t[1]=l*u,t[5]=m*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,m=o*c;t[0]=l*h,t[4]=m-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-m*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+m,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_o,e,bo)}lookAt(e,t,i){let s=this.elements;return _e.subVectors(e,t),_e.lengthSq()===0&&(_e.z=1),_e.normalize(),$e.crossVectors(i,_e),$e.lengthSq()===0&&(Math.abs(i.z)===1?_e.x+=1e-4:_e.z+=1e-4,_e.normalize(),$e.crossVectors(i,_e)),$e.normalize(),An.crossVectors(_e,$e),s[0]=$e.x,s[4]=An.x,s[8]=_e.x,s[1]=$e.y,s[5]=An.y,s[9]=_e.y,s[2]=$e.z,s[6]=An.z,s[10]=_e.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],m=i[6],y=i[10],g=i[14],x=i[3],w=i[7],S=i[11],T=i[15],M=s[0],E=s[4],F=s[8],D=s[12],G=s[1],L=s[5],P=s[9],R=s[13],U=s[2],I=s[6],z=s[10],X=s[14],ge=s[3],ye=s[7],Ue=s[11],Ce=s[15];return r[0]=a*M+o*G+l*U+c*ge,r[4]=a*E+o*L+l*I+c*ye,r[8]=a*F+o*P+l*z+c*Ue,r[12]=a*D+o*R+l*X+c*Ce,r[1]=h*M+u*G+d*U+f*ge,r[5]=h*E+u*L+d*I+f*ye,r[9]=h*F+u*P+d*z+f*Ue,r[13]=h*D+u*R+d*X+f*Ce,r[2]=p*M+m*G+y*U+g*ge,r[6]=p*E+m*L+y*I+g*ye,r[10]=p*F+m*P+y*z+g*Ue,r[14]=p*D+m*R+y*X+g*Ce,r[3]=x*M+w*G+S*U+T*ge,r[7]=x*E+w*L+S*I+T*ye,r[11]=x*F+w*P+S*z+T*Ue,r[15]=x*D+w*R+S*X+T*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],y=e[11],g=e[15];return p*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+m*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+y*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+g*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],y=e[14],g=e[15],x=u*y*c-m*d*c+m*l*f-o*y*f-u*l*g+o*d*g,w=p*d*c-h*y*c-p*l*f+a*y*f+h*l*g-a*d*g,S=h*m*c-p*u*c+p*o*f-a*m*f-h*o*g+a*u*g,T=p*u*l-h*m*l-p*o*d+a*m*d+h*o*y-a*u*y,M=t*x+i*w+s*S+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=x*E,e[1]=(m*d*r-u*y*r-m*s*f+i*y*f+u*s*g-i*d*g)*E,e[2]=(o*y*r-m*l*r+m*s*c-i*y*c-o*s*g+i*l*g)*E,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*E,e[4]=w*E,e[5]=(h*y*r-p*d*r+p*s*f-t*y*f-h*s*g+t*d*g)*E,e[6]=(p*l*r-a*y*r-p*s*c+t*y*c+a*s*g-t*l*g)*E,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*E,e[8]=S*E,e[9]=(p*u*r-h*m*r-p*i*f+t*m*f+h*i*g-t*u*g)*E,e[10]=(a*m*r-p*o*r+p*i*c-t*m*c-a*i*g+t*o*g)*E,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*E,e[12]=T*E,e[13]=(h*m*s-p*u*s+p*i*d-t*m*d-h*i*y+t*u*y)*E,e[14]=(p*o*s-a*m*s-p*i*l+t*m*l+a*i*y-t*o*y)*E,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,m=a*h,y=a*u,g=o*u,x=l*c,w=l*h,S=l*u,T=i.x,M=i.y,E=i.z;return s[0]=(1-(m+g))*T,s[1]=(f+S)*T,s[2]=(p-w)*T,s[3]=0,s[4]=(f-S)*M,s[5]=(1-(d+g))*M,s[6]=(y+x)*M,s[7]=0,s[8]=(p+w)*E,s[9]=(y-x)*E,s[10]=(1-(d+m))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=wt.set(s[0],s[1],s[2]).length(),a=wt.set(s[4],s[5],s[6]).length(),o=wt.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],De.copy(this);let c=1/r,h=1/a,u=1/o;return De.elements[0]*=c,De.elements[1]*=c,De.elements[2]*=c,De.elements[4]*=h,De.elements[5]*=h,De.elements[6]*=h,De.elements[8]*=u,De.elements[9]*=u,De.elements[10]*=u,t.setFromRotationMatrix(De),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Kt,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,m;if(l)p=r/(a-r),m=a*r/(a-r);else if(o===Kt)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Gi)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Kt,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,m;if(l)p=1/(a-r),m=a/(a-r);else if(o===Kt)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===Gi)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wt=new O,De=new Ee,_o=new O(0,0,0),bo=new O(1,1,1),$e=new O,An=new O,_e=new O,sr=new Ee,rr=new ve,We=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Z(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Z(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sr,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rr.setFromEuler(this),this.setFromQuaternion(rr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var Fn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mo=0,ar=new O,Tt=new ve,He=new Ee,Cn=new O,$t=new O,So=new O,wo=new ve,or=new O(1,0,0),lr=new O(0,1,0),cr=new O(0,0,1),hr={type:"added"},To={type:"removed"},Et={type:"childadded",child:null},Ni={type:"childremoved",child:null},Rt=class n extends jt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mo++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new We,i=new ve,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new B}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tt.setFromAxisAngle(e,t),this.quaternion.multiply(Tt),this}rotateOnWorldAxis(e,t){return Tt.setFromAxisAngle(e,t),this.quaternion.premultiply(Tt),this}rotateX(e){return this.rotateOnAxis(or,e)}rotateY(e){return this.rotateOnAxis(lr,e)}rotateZ(e){return this.rotateOnAxis(cr,e)}translateOnAxis(e,t){return ar.copy(e).applyQuaternion(this.quaternion),this.position.add(ar.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(or,e)}translateY(e){return this.translateOnAxis(lr,e)}translateZ(e){return this.translateOnAxis(cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(He.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cn.copy(e):Cn.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$t.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?He.lookAt($t,Cn,this.up):He.lookAt(Cn,$t,this.up),this.quaternion.setFromRotationMatrix(He),s&&(He.extractRotation(s.matrixWorld),Tt.setFromRotationMatrix(He),this.quaternion.premultiply(Tt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hr),Et.child=e,this.dispatchEvent(Et),Et.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(To),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),He.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),He.multiply(e.parent.matrixWorld)),e.applyMatrix4(He),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hr),Et.child=e,this.dispatchEvent(Et),Et.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,e,So),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($t,wo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ze={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function Ui(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Te){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=we.workingColorSpace){return this.r=e,this.g=t,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=we.workingColorSpace){if(e=go(e,1),t=Z(t,0,1),i=Z(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ui(a,r,e+1/3),this.g=Ui(a,r,e),this.b=Ui(a,r,e-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(e,t=Te){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Te){let i=mr[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ge(e.r),this.g=Ge(e.g),this.b=Ge(e.b),this}copyLinearToSRGB(e){return this.r=At(e.r),this.g=At(e.g),this.b=At(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Te){return we.workingToColorSpace(ue.copy(this),e),Math.round(Z(ue.r*255,0,255))*65536+Math.round(Z(ue.g*255,0,255))*256+Math.round(Z(ue.b*255,0,255))}getHexString(e=Te){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=we.workingColorSpace){we.workingToColorSpace(ue.copy(this),t);let i=ue.r,s=ue.g,r=ue.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=we.workingColorSpace){return we.workingToColorSpace(ue.copy(this),t),e.r=ue.r,e.g=ue.g,e.b=ue.b,e}getStyle(e=Te){we.workingToColorSpace(ue.copy(this),e);let t=ue.r,i=ue.g,s=ue.b;return e!==Te?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ze),this.setHSL(Ze.h+e,Ze.s+t,Ze.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ze),e.getHSL(Rn);let i=Ri(Ze.h,Rn.h,t),s=Ri(Ze.s,Rn.s,t),r=Ri(Ze.l,Rn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ue=new re;re.NAMES=mr;function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function me(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function In(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Eo(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ct=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kn=class extends ct{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oi,endingEnd:Oi}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bi:r=e,o=2*t-i;break;case zi:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bi:a=e,l=2*i-t;break;case zi:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),m=p*p,y=m*p,g=-d*y+2*d*m-d*p,x=(1+d)*y+(-1.5-2*d)*m+(-.5+d)*p+1,w=(-1-f)*y+(1.5+f)*m+.5*p,S=f*y-f*m;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[c+T]+w*a[l+T]+S*a[u+T];return r}},On=class extends ct{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Bn=class extends ct{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},be=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=In(t,this.TimeBufferType),this.values=In(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:In(e.times,Array),values:In(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new On(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kn(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jt:t=this.InterpolantFactoryMethodDiscrete;break;case Dn:t=this.InterpolantFactoryMethodLinear;break;case Pn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jt;case this.InterpolantFactoryMethodLinear:return Dn;case this.InterpolantFactoryMethodSmooth:return Pn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Eo(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pn,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let m=t[u+p];if(m!==t[d+p]||m!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};be.prototype.ValueTypeName="";be.prototype.TimeBufferType=Float32Array;be.prototype.ValueBufferType=Float32Array;be.prototype.DefaultInterpolation=Dn;var Ke=class extends be{constructor(e,t,i){super(e,t,i)}};Ke.prototype.ValueTypeName="bool";Ke.prototype.ValueBufferType=Array;Ke.prototype.DefaultInterpolation=Jt;Ke.prototype.InterpolantFactoryMethodLinear=void 0;Ke.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends be{constructor(e,t,i,s){super(e,t,i,s)}};zn.prototype.ValueTypeName="color";var Vn=class extends be{constructor(e,t,i,s){super(e,t,i,s)}};Vn.prototype.ValueTypeName="number";var Hn=class extends ct{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qt=class extends be{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Hn(this.times,this.values,this.getValueSize(),e)}};Qt.prototype.ValueTypeName="quaternion";Qt.prototype.InterpolantFactoryMethodSmooth=void 0;var Je=class extends be{constructor(e,t,i){super(e,t,i)}};Je.prototype.ValueTypeName="string";Je.prototype.ValueBufferType=Array;Je.prototype.DefaultInterpolation=Jt;Je.prototype.InterpolantFactoryMethodLinear=void 0;Je.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends be{constructor(e,t,i,s){super(e,t,i,s)}};Gn.prototype.ValueTypeName="vector";var Wn=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vr=new Wn,Xn=class{constructor(e){this.manager=e!==void 0?e:vr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss="\\[\\]\\.:\\/",Ao=new RegExp("["+ss+"]","g"),rs="[^"+ss+"]",Co="[^"+ss.replace("\\.","")+"]",Ro=/((?:WC+[\/:])*)/.source.replace("WC",rs),Io=/(WCOD+)?/.source.replace("WCOD",Co),Po=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rs),Lo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rs),Do=new RegExp("^"+Ro+Io+Po+Lo+"$"),No=["material","materials","bones","map"],qi=class{constructor(e,t,i){let s=i||J.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},J=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ao,"")}static parseTrackName(e){let t=Do.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);No.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};J.Composite=qi;J.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};J.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};J.prototype.GetterByBindingType=[J.prototype._getValue_direct,J.prototype._getValue_array,J.prototype._getValue_arrayElement,J.prototype._getValue_toArray];J.prototype.SetterByBindingTypeAndVersioning=[[J.prototype._setValue_direct,J.prototype._setValue_direct_setNeedsUpdate,J.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[J.prototype._setValue_array,J.prototype._setValue_array_setNeedsUpdate,J.prototype._setValue_array_setMatrixWorldNeedsUpdate],[J.prototype._setValue_arrayElement,J.prototype._setValue_arrayElement_setNeedsUpdate,J.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[J.prototype._setValue_fromArray,J.prototype._setValue_fromArray_setNeedsUpdate,J.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Uo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fo=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ko=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vo=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ho=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Go=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yo=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$o=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,el=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,il=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sl=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,al=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ol=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ll=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ul="gl_FragColor = linearToOutputTexel( gl_FragColor );",dl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ml=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_l=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ml=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tl=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,El=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Al=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Il=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pl=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ll=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dl=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nl=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ul=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ql=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$l=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ql=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ic=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ac=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_c=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ec=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ac=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ic=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uc=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$c=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eh=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,th=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nh=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ih=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rh=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ah=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ch=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,V={alphahash_fragment:Uo,alphahash_pars_fragment:Fo,alphamap_fragment:ko,alphamap_pars_fragment:Oo,alphatest_fragment:Bo,alphatest_pars_fragment:zo,aomap_fragment:Vo,aomap_pars_fragment:Ho,batching_pars_vertex:Go,batching_vertex:Wo,begin_vertex:Xo,beginnormal_vertex:qo,bsdfs:Yo,iridescence_fragment:$o,bumpmap_pars_fragment:Zo,clipping_planes_fragment:Ko,clipping_planes_pars_fragment:Jo,clipping_planes_pars_vertex:jo,clipping_planes_vertex:Qo,color_fragment:el,color_pars_fragment:tl,color_pars_vertex:nl,color_vertex:il,common:sl,cube_uv_reflection_fragment:rl,defaultnormal_vertex:al,displacementmap_pars_vertex:ol,displacementmap_vertex:ll,emissivemap_fragment:cl,emissivemap_pars_fragment:hl,colorspace_fragment:ul,colorspace_pars_fragment:dl,envmap_fragment:fl,envmap_common_pars_fragment:pl,envmap_pars_fragment:ml,envmap_pars_vertex:gl,envmap_physical_pars_fragment:Al,envmap_vertex:vl,fog_vertex:yl,fog_pars_vertex:xl,fog_fragment:_l,fog_pars_fragment:bl,gradientmap_pars_fragment:Ml,lightmap_pars_fragment:Sl,lights_lambert_fragment:wl,lights_lambert_pars_fragment:Tl,lights_pars_begin:El,lights_toon_fragment:Cl,lights_toon_pars_fragment:Rl,lights_phong_fragment:Il,lights_phong_pars_fragment:Pl,lights_physical_fragment:Ll,lights_physical_pars_fragment:Dl,lights_fragment_begin:Nl,lights_fragment_maps:Ul,lights_fragment_end:Fl,logdepthbuf_fragment:kl,logdepthbuf_pars_fragment:Ol,logdepthbuf_pars_vertex:Bl,logdepthbuf_vertex:zl,map_fragment:Vl,map_pars_fragment:Hl,map_particle_fragment:Gl,map_particle_pars_fragment:Wl,metalnessmap_fragment:Xl,metalnessmap_pars_fragment:ql,morphinstance_vertex:Yl,morphcolor_vertex:$l,morphnormal_vertex:Zl,morphtarget_pars_vertex:Kl,morphtarget_vertex:Jl,normal_fragment_begin:jl,normal_fragment_maps:Ql,normal_pars_fragment:ec,normal_pars_vertex:tc,normal_vertex:nc,normalmap_pars_fragment:ic,clearcoat_normal_fragment_begin:sc,clearcoat_normal_fragment_maps:rc,clearcoat_pars_fragment:ac,iridescence_pars_fragment:oc,opaque_fragment:lc,packing:cc,premultiplied_alpha_fragment:hc,project_vertex:uc,dithering_fragment:dc,dithering_pars_fragment:fc,roughnessmap_fragment:pc,roughnessmap_pars_fragment:mc,shadowmap_pars_fragment:gc,shadowmap_pars_vertex:vc,shadowmap_vertex:yc,shadowmask_pars_fragment:xc,skinbase_vertex:_c,skinning_pars_vertex:bc,skinning_vertex:Mc,skinnormal_vertex:Sc,specularmap_fragment:wc,specularmap_pars_fragment:Tc,tonemapping_fragment:Ec,tonemapping_pars_fragment:Ac,transmission_fragment:Cc,transmission_pars_fragment:Rc,uv_pars_fragment:Ic,uv_pars_vertex:Pc,uv_vertex:Lc,worldpos_vertex:Dc,background_vert:Nc,background_frag:Uc,backgroundCube_vert:Fc,backgroundCube_frag:kc,cube_vert:Oc,cube_frag:Bc,depth_vert:zc,depth_frag:Vc,distanceRGBA_vert:Hc,distanceRGBA_frag:Gc,equirect_vert:Wc,equirect_frag:Xc,linedashed_vert:qc,linedashed_frag:Yc,meshbasic_vert:$c,meshbasic_frag:Zc,meshlambert_vert:Kc,meshlambert_frag:Jc,meshmatcap_vert:jc,meshmatcap_frag:Qc,meshnormal_vert:eh,meshnormal_frag:th,meshphong_vert:nh,meshphong_frag:ih,meshphysical_vert:sh,meshphysical_frag:rh,meshtoon_vert:ah,meshtoon_frag:oh,points_vert:lh,points_frag:ch,shadow_vert:hh,shadow_frag:uh,sprite_vert:dh,sprite_frag:fh},A={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},yr={basic:{uniforms:me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.fog]),vertexShader:V.meshbasic_vert,fragmentShader:V.meshbasic_frag},lambert:{uniforms:me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new re(0)}}]),vertexShader:V.meshlambert_vert,fragmentShader:V.meshlambert_frag},phong:{uniforms:me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:V.meshphong_vert,fragmentShader:V.meshphong_frag},standard:{uniforms:me([A.common,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.roughnessmap,A.metalnessmap,A.fog,A.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},toon:{uniforms:me([A.common,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.gradientmap,A.fog,A.lights,{emissive:{value:new re(0)}}]),vertexShader:V.meshtoon_vert,fragmentShader:V.meshtoon_frag},matcap:{uniforms:me([A.common,A.bumpmap,A.normalmap,A.displacementmap,A.fog,{matcap:{value:null}}]),vertexShader:V.meshmatcap_vert,fragmentShader:V.meshmatcap_frag},points:{uniforms:me([A.points,A.fog]),vertexShader:V.points_vert,fragmentShader:V.points_frag},dashed:{uniforms:me([A.common,A.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V.linedashed_vert,fragmentShader:V.linedashed_frag},depth:{uniforms:me([A.common,A.displacementmap]),vertexShader:V.depth_vert,fragmentShader:V.depth_frag},normal:{uniforms:me([A.common,A.bumpmap,A.normalmap,A.displacementmap,{opacity:{value:1}}]),vertexShader:V.meshnormal_vert,fragmentShader:V.meshnormal_frag},sprite:{uniforms:me([A.sprite,A.fog]),vertexShader:V.sprite_vert,fragmentShader:V.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V.background_vert,fragmentShader:V.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:V.backgroundCube_vert,fragmentShader:V.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V.cube_vert,fragmentShader:V.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V.equirect_vert,fragmentShader:V.equirect_frag},distanceRGBA:{uniforms:me([A.common,A.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V.distanceRGBA_vert,fragmentShader:V.distanceRGBA_frag},shadow:{uniforms:me([A.lights,A.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:V.shadow_vert,fragmentShader:V.shadow_frag}};yr.physical={uniforms:me([yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag};var ht=(1+Math.sqrt(5))/2,It=1/ht,r1=[new O(-ht,It,0),new O(ht,It,0),new O(-It,0,ht),new O(It,0,ht),new O(0,ht,-It),new O(0,ht,It),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];var a1=new Float32Array(16),o1=new Float32Array(9),l1=new Float32Array(4);var c1={[Yi]:$i,[Zi]:Qi,[Ji]:es,[Ki]:ji,[$i]:Yi,[Qi]:Zi,[es]:Ji,[ji]:Ki};var ut={points:[[0,-3.4064,5.97951],[0,-1.12687,7.4756],[0,-2.08902,6.05827],[-.46393,.95536,6.63358],[0,-.46317,7.58658],[0,.36567,7.24287],[0,2.47325,5.78863],[-4.25308,2.57765,3.2797],[0,4.01904,5.28476],[0,4.88598,5.38526],[0,8.26178,4.48153],[0,-3.70681,5.86492],[0,-3.9183,5.56943],[0,-3.99444,5.21948],[0,-4.5424,5.40475],[0,-4.74558,5.52946],[0,-5.01957,5.60145],[0,-5.36512,5.53544],[0,-6.14962,5.07137],[0,-1.5011,7.1122],[-.41611,-1.46645,6.44766],[-7.08796,5.4348,.09962],[-2.62864,2.0359,3.84812],[-3.19836,1.98582,3.79695],[-3.77515,2.0394,3.64619],[-4.46582,2.42295,3.15517],[-2.16429,2.18987,3.85182],[-3.20823,3.22393,4.11582],[-2.6738,3.20534,4.0922],[-3.74519,3.16529,3.97241],[-4.16102,3.05907,3.71955],[-5.06201,1.93442,2.77609],[-2.26666,-7.42577,4.38981],[-4.44586,2.66399,3.17342],[-7.21453,2.26301,.07315],[-5.79979,2.34955,2.20406],[-2.84494,-.72087,4.43313],[-.71145,-3.32936,5.87704],[-.60603,-3.92456,5.44492],[-1.43161,-3.50095,5.49619],[-1.91491,-3.80315,5.02893],[-1.13104,-3.97394,5.18965],[-1.56355,-4.08276,4.84226],[-2.65011,-5.00365,4.18848],[-.42705,-1.09413,7.36053],[-.4964,-.47566,7.44036],[-5.25331,3.88158,3.36316],[-1.7187,.97461,4.55836],[-1.60863,-.94252,5.81419],[-1.65127,-.61087,5.58132],[-4.7655,-.70155,3.53463],[-.47831,.29577,7.10101],[-3.73496,4.50823,4.55045],[-4.5886,4.30204,4.04848],[-6.27933,6.61543,1.42585],[-1.22094,4.14217,5.10604],[-2.19349,3.10032,4.00058],[-3.10264,-4.35298,4.0959],[-6.71968,-4.78864,-1.7454],[-1.19382,-1.3068,5.73775],[-.72977,-1.59371,5.83321],[-2.45621,-4.34262,4.28388],[-2.20482,-4.30451,4.1625],[-4.98589,4.80246,3.75198],[-1.59229,-1.25771,5.45695],[-2.64455,4.52465,4.92156],[-2.76029,5.10097,5.01599],[-3.52396,8.00598,3.72916],[-5.59976,5.71547,2.72426],[-3.06393,6.56614,4.52998],[-5.72097,4.25458,2.83085],[-6.37439,4.78559,1.59169],[-.67273,-3.68802,5.7378],[-1.26256,-3.78769,5.41778],[-1.73255,-3.95277,5.00058],[-1.04362,-1.46497,5.66246],[-2.32123,-4.32907,4.25816],[-2.05685,-4.47767,4.52088],[-2.15308,-4.27632,4.03809],[-.94687,-1.03525,6.51227],[-1.46913,-4.03635,4.60491],[-1.02434,-3.98985,4.92669],[-.53342,-3.99322,5.1382],[-.76972,-6.09539,4.98588],[-.69961,-5.29185,5.4483],[-.66969,-4.94977,5.50961],[-.63095,-4.6951,5.44937],[-.58322,-4.51798,5.33987],[-1.53717,-4.42321,4.74547],[-1.6156,-4.47594,4.81363],[-1.72905,-4.61868,4.85446],[-1.83862,-4.82875,4.82374],[-2.36825,-3.10624,4.8681],[-7.54224,-1.04928,-2.43132],[0,-1.724,6.60139],[-1.82661,-4.39953,4.39902],[-1.92956,-4.41183,4.49705],[-.59744,-2.01369,5.86646],[-1.40563,-1.7142,5.24109],[-.66245,-1.81932,5.86376],[-2.34234,.57222,4.2943],[-3.32732,.10486,4.11386],[-1.72617,-.91917,5.27336],[-5.1332,7.4856,2.66044],[-4.53864,6.31991,3.68342],[-3.98656,5.10949,4.46631],[-2.16968,-5.44043,4.45587],[-1.39563,5.01196,5.31603],[-1.6195,6.59922,4.92111],[-1.8914,8.23638,4.275],[-4.19583,2.2352,3.3751],[-5.73334,1.41174,2.43173],[-1.85989,2.35576,3.84318],[-4.98861,3.07465,3.08386],[-1.30326,1.41645,4.83109],[-1.30576,-.67278,6.41596],[-6.46517,.93712,1.68987],[-5.25866,.94581,2.97431],[-4.43234,.7221,3.52261],[-3.30068,.86164,3.87278],[-2.43018,1.13149,4.03903],[-1.82073,1.46795,4.22412],[-.56322,2.30769,5.56679],[-6.33814,-.52928,1.88118],[-5.5877,3.20807,2.68784],[-.24262,-1.46286,7.07149],[-1.61125,.33933,4.89542],[-7.74309,2.365,-2.00517],[-1.39114,1.85105,4.449],[-1.78579,-.97828,4.85047],[-4.67096,2.66446,3.08407],[-1.33397,-.28376,6.09705],[-7.2709,-2.89092,-2.25245],[-1.85643,2.58524,3.7579],[-.92339,.07308,6.67194],[-5.00059,-6.13513,1.89252],[-5.08528,-7.17859,.71471],[-7.15929,-.81182,-.07204],[-5.84305,-5.24802,.92409],[-6.84726,3.66292,.7247],[-2.41294,-8.25885,4.11921],[-.17991,-1.68986,6.5733],[-2.10366,-.16395,4.56612],[-6.40757,2.23602,1.56084],[-3.67007,2.36015,3.63523],[-3.17719,2.29427,3.7757],[-2.19612,-4.59832,4.47979],[-6.23488,-1.94443,1.66354],[-1.29292,-9.29592,4.09406],[-3.21065,-8.53328,2.802],[-4.06893,-7.99311,1.92512],[0,6.54539,5.02731],[0,-9.40338,4.26449],[-2.72403,2.3158,3.77715],[-2.28846,2.39889,3.6976],[-1.99831,2.49655,3.68915],[-6.13004,3.39926,2.03852],[-2.28846,2.8865,3.77503],[-2.72403,2.96181,3.87177],[-3.17719,2.96414,3.87697],[-3.67007,2.92771,3.72432],[-4.01839,2.85736,3.48298],[-7.55581,4.10681,-.99192],[-4.01839,2.4837,3.4409],[0,-2.52194,5.93226],[-1.77622,-2.68395,5.21312],[-1.22224,-1.18244,5.95247],[-.73149,-2.53668,5.81534],[0,3.27103,5.23601],[-4.13527,-6.99664,2.67197],[-3.31181,-7.66081,3.38296],[-1.3137,-8.63999,4.70246],[-5.94052,-6.22363,-.63147],[-1.99831,2.74384,3.74403],[-.90145,1.23699,5.75426],[0,-8.76524,4.89144],[-2.30898,-8.9742,3.60907],[-6.95415,-2.43984,-.13116],[-1.09882,-4.45879,5.12073],[-1.18112,-4.58,5.18956],[-1.25582,-4.7879,5.23705],[-1.32509,-5.10651,5.20501],[-1.54639,-5.81939,4.75789],[-1.95375,-4.18389,4.43171],[-2.1178,-4.13709,4.5551],[-2.28534,-4.0512,4.58244],[-2.85016,-3.66572,4.48499],[-5.27854,-2.23894,2.86122],[-.94671,1.90763,5.19678],[-1.31417,3.10491,4.2314],[-1.78,2.86,3.88156],[-1.84511,-4.09888,4.24726],[-5.43619,-4.03048,2.10985],[-.76644,3.18213,4.86145],[-1.93862,-6.61441,4.52108],[0,1.05941,6.7746],[-.51657,1.58357,6.14836],[0,1.72837,6.31675],[-1.24681,.2303,5.68104],[0,-7.94219,5.18117],[0,-6.9915,5.15348],[-.99783,-6.93092,4.97958],[-3.28881,-5.38251,3.79575],[-2.31163,-1.56624,4.59009],[-2.68025,-6.11157,4.09615],[-3.83293,-1.53733,4.13773],[-2.96186,-2.27421,4.44094],[-4.3869,-2.68329,3.64389],[-1.2173,-7.83447,4.96929],[-1.54237,-.13684,5.20101],[-3.87838,-6.04176,3.31108],[-3.08404,-6.80984,3.81419],[-3.74732,-4.50354,3.72645],[-6.09413,-3.20599,1.47348],[-4.58899,-4.72873,2.98322],[-6.58323,-3.94127,.07027],[-3.49258,-3.19582,4.1302],[-1.25554,.80234,5.30755],[-1.12612,-.9336,6.53878],[-1.44311,-1.14277,5.90513],[-.92304,-.52904,7.00342],[-1.75539,3.52912,4.3277],[-2.63259,3.71383,4.36463],[-3.38806,3.72198,4.30903],[-4.07577,3.67541,4.07606],[-4.62291,3.47469,3.64632],[-5.17175,2.53575,2.67087],[-7.29733,.76317,-.04877],[-4.70683,1.651,3.10953],[-4.07171,1.47682,3.47694],[-3.26982,1.47066,3.73195],[-2.52757,1.61731,3.86544],[-1.97089,1.85851,3.96178],[-1.57954,2.09794,4.085],[-7.66418,.67313,-2.43587],[-1.39704,-1.34014,5.63038],[-.88484,.65874,6.23323],[-.7671,-.96803,7.07793],[-.46021,-1.33411,6.78745],[-.74862,-1.06799,6.7983],[-1.23641,-1.58557,5.48049],[-.38731,-1.40999,6.95771],[-.31993,-1.60793,6.50868],[-1.63963,2.5563,3.86374],[-1.25565,2.46714,4.2038],[-1.03136,2.38266,4.61585],[-4.25308,2.7723,3.3153],[-4.53,2.91,3.33968],[.46393,.95536,6.63358],[4.25308,2.57765,3.2797],[.41611,-1.46645,6.44766],[7.08796,5.4348,.09962],[2.62864,2.0359,3.84812],[3.19836,1.98582,3.79695],[3.77515,2.0394,3.64619],[4.46582,2.42295,3.15517],[2.16429,2.18987,3.85182],[3.20823,3.22393,4.11582],[2.6738,3.20534,4.0922],[3.74519,3.16529,3.97241],[4.16102,3.05907,3.71955],[5.06201,1.93442,2.77609],[2.26666,-7.42577,4.38981],[4.44586,2.66399,3.17342],[7.21453,2.26301,.07315],[5.79979,2.34955,2.20406],[2.84494,-.72087,4.43313],[.71145,-3.32936,5.87704],[.60603,-3.92456,5.44492],[1.43161,-3.50095,5.49619],[1.91491,-3.80315,5.02893],[1.13104,-3.97394,5.18965],[1.56355,-4.08276,4.84226],[2.65011,-5.00365,4.18848],[.42705,-1.09413,7.36053],[.4964,-.47566,7.44036],[5.25331,3.88158,3.36316],[1.7187,.97461,4.55836],[1.60863,-.94252,5.81419],[1.65127,-.61087,5.58132],[4.7655,-.70155,3.53463],[.47831,.29577,7.10101],[3.73496,4.50823,4.55045],[4.5886,4.30204,4.04848],[6.27933,6.61543,1.42585],[1.22094,4.14217,5.10604],[2.19349,3.10032,4.00058],[3.10264,-4.35298,4.0959],[6.71968,-4.78864,-1.7454],[1.19382,-1.3068,5.73775],[.72977,-1.59371,5.83321],[2.45621,-4.34262,4.28388],[2.20482,-4.30451,4.1625],[4.98589,4.80246,3.75198],[1.59229,-1.25771,5.45695],[2.64455,4.52465,4.92156],[2.76029,5.10097,5.01599],[3.52396,8.00598,3.72916],[5.59976,5.71547,2.72426],[3.06393,6.56614,4.52998],[5.72097,4.25458,2.83085],[6.37439,4.78559,1.59169],[.67273,-3.68802,5.7378],[1.26256,-3.78769,5.41778],[1.73255,-3.95277,5.00058],[1.04362,-1.46497,5.66246],[2.32123,-4.32907,4.25816],[2.05685,-4.47767,4.52088],[2.15308,-4.27632,4.03809],[.94687,-1.03525,6.51227],[1.46913,-4.03635,4.60491],[1.02434,-3.98985,4.92669],[.53342,-3.99322,5.1382],[.76972,-6.09539,4.98588],[.69961,-5.29185,5.4483],[.66969,-4.94977,5.50961],[.63095,-4.6951,5.44937],[.58322,-4.51798,5.33987],[1.53717,-4.42321,4.74547],[1.6156,-4.47594,4.81363],[1.72905,-4.61868,4.85446],[1.83862,-4.82875,4.82374],[2.36825,-3.10624,4.8681],[7.54224,-1.04928,-2.43132],[1.82661,-4.39953,4.39902],[1.92956,-4.41183,4.49705],[.59744,-2.01369,5.86646],[1.40563,-1.7142,5.24109],[.66245,-1.81932,5.86376],[2.34234,.57222,4.2943],[3.32732,.10486,4.11386],[1.72617,-.91917,5.27336],[5.1332,7.4856,2.66044],[4.53864,6.31991,3.68342],[3.98656,5.10949,4.46631],[2.16968,-5.44043,4.45587],[1.39563,5.01196,5.31603],[1.6195,6.59922,4.92111],[1.8914,8.23638,4.275],[4.19583,2.2352,3.3751],[5.73334,1.41174,2.43173],[1.85989,2.35576,3.84318],[4.98861,3.07465,3.08386],[1.30326,1.41645,4.83109],[1.30576,-.67278,6.41596],[6.46517,.93712,1.68987],[5.25866,.94581,2.97431],[4.43234,.7221,3.52261],[3.30068,.86164,3.87278],[2.43018,1.13149,4.03903],[1.82073,1.46795,4.22412],[.56322,2.30769,5.56679],[6.33814,-.52928,1.88118],[5.5877,3.20807,2.68784],[.24262,-1.46286,7.07149],[1.61125,.33933,4.89542],[7.74309,2.365,-2.00517],[1.39114,1.85105,4.449],[1.78579,-.97828,4.85047],[4.67096,2.66446,3.08407],[1.33397,-.28376,6.09705],[7.2709,-2.89092,-2.25245],[1.85643,2.58524,3.7579],[.92339,.07308,6.67194],[5.00059,-6.13513,1.89252],[5.08528,-7.17859,.71471],[7.15929,-.81182,-.07204],[5.84305,-5.24802,.92409],[6.84726,3.66292,.7247],[2.41294,-8.25885,4.11921],[.17991,-1.68986,6.5733],[2.10366,-.16395,4.56612],[6.40757,2.23602,1.56084],[3.67007,2.36015,3.63523],[3.17719,2.29427,3.7757],[2.19612,-4.59832,4.47979],[6.23488,-1.94443,1.66354],[1.29292,-9.29592,4.09406],[3.21065,-8.53328,2.802],[4.06893,-7.99311,1.92512],[2.72403,2.3158,3.77715],[2.28846,2.39889,3.6976],[1.99831,2.49655,3.68915],[6.13004,3.39926,2.03852],[2.28846,2.8865,3.77503],[2.72403,2.96181,3.87177],[3.17719,2.96414,3.87697],[3.67007,2.92771,3.72432],[4.01839,2.85736,3.48298],[7.55581,4.10681,-.99192],[4.01839,2.4837,3.4409],[1.77622,-2.68395,5.21312],[1.22224,-1.18244,5.95247],[.73149,-2.53668,5.81534],[4.13527,-6.99664,2.67197],[3.31181,-7.66081,3.38296],[1.3137,-8.63999,4.70246],[5.94052,-6.22363,-.63147],[1.99831,2.74384,3.74403],[.90145,1.23699,5.75426],[2.30898,-8.9742,3.60907],[6.95415,-2.43984,-.13116],[1.09882,-4.45879,5.12073],[1.18112,-4.58,5.18956],[1.25582,-4.7879,5.23705],[1.32509,-5.10651,5.20501],[1.54639,-5.81939,4.75789],[1.95375,-4.18389,4.43171],[2.1178,-4.13709,4.5551],[2.28534,-4.0512,4.58244],[2.85016,-3.66572,4.48499],[5.27854,-2.23894,2.86122],[.94671,1.90763,5.19678],[1.31417,3.10491,4.2314],[1.78,2.86,3.88156],[1.84511,-4.09888,4.24726],[5.43619,-4.03048,2.10985],[.76644,3.18213,4.86145],[1.93862,-6.61441,4.52108],[.51657,1.58357,6.14836],[1.24681,.2303,5.68104],[.99783,-6.93092,4.97958],[3.28881,-5.38251,3.79575],[2.31163,-1.56624,4.59009],[2.68025,-6.11157,4.09615],[3.83293,-1.53733,4.13773],[2.96186,-2.27421,4.44094],[4.3869,-2.68329,3.64389],[1.2173,-7.83447,4.96929],[1.54237,-.13684,5.20101],[3.87838,-6.04176,3.31108],[3.08404,-6.80984,3.81419],[3.74732,-4.50354,3.72645],[6.09413,-3.20599,1.47348],[4.58899,-4.72873,2.98322],[6.58323,-3.94127,.07027],[3.49258,-3.19582,4.1302],[1.25554,.80234,5.30755],[1.12612,-.9336,6.53878],[1.44311,-1.14277,5.90513],[.92304,-.52904,7.00342],[1.75539,3.52912,4.3277],[2.63259,3.71383,4.36463],[3.38806,3.72198,4.30903],[4.07577,3.67541,4.07606],[4.62291,3.47469,3.64632],[5.17175,2.53575,2.67087],[7.29733,.76317,-.04877],[4.70683,1.651,3.10953],[4.07171,1.47682,3.47694],[3.26982,1.47066,3.73195],[2.52757,1.61731,3.86544],[1.97089,1.85851,3.96178],[1.57954,2.09794,4.085],[7.66418,.67313,-2.43587],[1.39704,-1.34014,5.63038],[.88484,.65874,6.23323],[.7671,-.96803,7.07793],[.46021,-1.33411,6.78745],[.74862,-1.06799,6.7983],[1.23641,-1.58557,5.48049],[.38731,-1.40999,6.95771],[.31993,-1.60793,6.50868],[1.63963,2.5563,3.86374],[1.25565,2.46714,4.2038],[1.03136,2.38266,4.61585],[4.25308,2.7723,3.3153],[4.53,2.91,3.33968]],tris:[[127,34,139],[11,0,37],[232,231,120],[72,37,39],[128,121,47],[232,121,128],[104,69,67],[175,171,148],[118,50,101],[73,39,40],[9,151,108],[48,115,131],[194,204,211],[74,40,185],[80,42,183],[40,92,186],[230,229,118],[202,212,214],[83,18,17],[76,61,146],[160,29,30],[56,157,173],[106,204,194],[135,214,192],[203,165,98],[21,71,68],[51,45,4],[144,24,23],[77,146,91],[205,50,187],[201,200,18],[91,106,182],[90,91,181],[85,84,17],[206,203,36],[148,171,140],[92,40,39],[193,189,244],[159,158,28],[247,246,161],[236,3,196],[54,68,104],[193,168,8],[117,228,31],[189,193,55],[98,97,99],[126,47,100],[166,79,218],[155,154,26],[209,49,131],[135,136,150],[47,126,217],[223,52,53],[45,51,134],[211,170,140],[67,69,108],[43,106,91],[230,119,120],[226,130,247],[63,53,52],[238,20,242],[46,70,156],[78,62,96],[46,53,63],[143,34,227],[123,117,111],[44,125,19],[236,134,51],[216,206,205],[154,153,22],[39,37,167],[200,201,208],[36,142,100],[57,212,202],[20,60,99],[28,158,157],[35,226,113],[160,159,27],[204,202,210],[113,225,46],[43,202,204],[62,76,77],[137,123,116],[41,38,72],[203,129,142],[64,98,240],[49,102,64],[41,73,74],[212,216,207],[42,74,184],[169,170,211],[170,149,176],[105,66,69],[122,6,168],[123,147,187],[96,77,90],[65,55,107],[89,90,180],[101,100,120],[63,105,104],[93,137,227],[15,86,85],[129,102,49],[14,87,86],[55,8,9],[100,47,121],[145,23,22],[88,89,179],[6,122,196],[88,95,96],[138,172,136],[215,58,172],[115,48,219],[42,80,81],[195,3,51],[43,146,61],[171,175,199],[81,82,38],[53,46,225],[144,163,110],[52,65,66],[229,228,117],[34,127,234],[107,108,69],[109,108,151],[48,64,235],[62,78,191],[129,209,126],[111,35,143],[117,123,50],[222,65,52],[19,125,141],[221,55,65],[3,195,197],[25,7,33],[220,237,44],[70,71,139],[122,193,245],[247,130,33],[71,21,162],[170,169,150],[188,174,196],[216,186,92],[2,97,167],[141,125,241],[164,167,37],[72,38,12],[38,82,13],[63,68,71],[226,35,111],[101,50,205],[206,92,165],[209,198,217],[165,167,97],[220,115,218],[133,112,243],[239,238,241],[214,135,169],[190,173,133],[171,208,32],[125,44,237],[86,87,178],[85,86,179],[84,85,180],[83,84,181],[201,83,182],[137,93,132],[76,62,183],[61,76,184],[57,61,185],[212,57,186],[214,207,187],[34,143,156],[79,239,237],[123,137,177],[44,1,4],[201,194,32],[64,102,129],[213,215,138],[59,166,219],[242,99,97],[2,94,141],[75,59,235],[24,110,228],[25,130,226],[23,24,229],[22,23,230],[26,22,231],[112,26,232],[189,190,243],[221,56,190],[28,56,221],[27,28,222],[29,27,223],[30,29,224],[247,30,225],[238,79,20],[166,59,75],[60,75,240],[147,177,215],[20,79,166],[187,147,213],[112,233,244],[233,128,245],[128,114,188],[114,217,174],[131,115,220],[217,198,236],[198,131,134],[177,132,58],[143,35,124],[110,163,7],[228,110,25],[356,389,368],[11,302,267],[452,350,349],[302,303,269],[357,343,277],[452,453,357],[333,332,297],[175,152,377],[347,348,330],[303,304,270],[9,336,337],[278,279,360],[418,262,431],[304,408,409],[310,415,407],[270,409,410],[450,348,347],[422,430,434],[313,314,17],[306,307,375],[387,388,260],[286,414,398],[335,406,418],[364,367,416],[423,358,327],[251,284,298],[281,5,4],[373,374,253],[307,320,321],[425,427,411],[421,313,18],[321,405,406],[320,404,405],[315,16,17],[426,425,266],[377,400,369],[322,391,269],[417,465,464],[386,257,258],[466,260,388],[456,399,419],[284,332,333],[417,285,8],[346,340,261],[413,441,285],[327,460,328],[355,371,329],[392,439,438],[382,341,256],[429,420,360],[364,394,379],[277,343,437],[443,444,283],[275,440,363],[431,262,369],[297,338,337],[273,375,321],[450,451,349],[446,342,467],[293,334,282],[458,461,462],[276,353,383],[308,324,325],[276,300,293],[372,345,447],[352,345,340],[274,1,19],[456,248,281],[436,427,425],[381,256,252],[269,391,393],[200,199,428],[266,330,329],[287,273,422],[250,462,328],[258,286,384],[265,353,342],[387,259,257],[424,431,430],[342,353,276],[273,335,424],[292,325,307],[366,447,345],[271,303,302],[423,266,371],[294,455,460],[279,278,294],[271,272,304],[432,434,427],[272,407,408],[394,430,431],[395,369,400],[334,333,299],[351,417,168],[352,280,411],[325,319,320],[295,296,336],[319,403,404],[330,348,349],[293,298,333],[323,454,447],[15,16,315],[358,429,279],[14,15,316],[285,336,9],[329,349,350],[374,380,252],[318,402,403],[6,197,419],[318,319,325],[367,364,365],[435,367,397],[344,438,439],[272,271,311],[195,5,281],[273,287,291],[396,428,199],[311,271,268],[283,444,445],[373,254,339],[282,334,296],[449,347,346],[264,447,454],[336,296,299],[338,10,151],[278,439,455],[292,407,415],[358,371,355],[340,345,372],[346,347,280],[442,443,282],[19,94,370],[441,442,295],[248,419,197],[263,255,359],[440,275,274],[300,383,368],[351,412,465],[263,467,466],[301,368,389],[395,378,379],[412,351,419],[436,426,322],[2,164,393],[370,462,461],[164,0,267],[302,11,12],[268,12,13],[293,300,301],[446,261,340],[330,266,425],[426,423,391],[429,355,437],[391,327,326],[440,457,438],[341,382,362],[459,457,461],[434,430,394],[414,463,362],[396,369,262],[354,461,457],[316,403,402],[315,404,403],[314,405,404],[313,406,405],[421,418,406],[366,401,361],[306,408,407],[291,409,408],[287,410,409],[432,436,410],[434,416,411],[264,368,383],[309,438,457],[352,376,401],[274,275,4],[421,428,262],[294,327,358],[433,416,367],[289,455,439],[462,370,326],[2,326,370],[305,460,455],[254,449,448],[255,261,446],[253,450,449],[252,451,450],[256,452,451],[341,453,452],[413,464,463],[441,413,414],[258,442,441],[257,443,442],[259,444,443],[260,445,444],[467,342,445],[459,458,250],[289,392,290],[290,328,460],[376,433,435],[250,290,392],[411,416,433],[341,463,464],[453,464,465],[357,465,412],[343,412,399],[360,363,440],[437,399,456],[420,456,363],[401,435,288],[372,383,353],[339,255,249],[448,261,255],[133,243,190],[133,155,112],[33,246,247],[33,130,25],[398,384,286],[362,398,414],[362,463,341],[263,359,467],[263,249,255],[466,467,260],[75,60,166],[238,239,79],[162,127,139],[72,11,37],[121,232,120],[73,72,39],[114,128,47],[233,232,128],[103,104,67],[152,175,148],[119,118,101],[74,73,40],[107,9,108],[49,48,131],[32,194,211],[184,74,185],[191,80,183],[185,40,186],[119,230,118],[210,202,214],[84,83,17],[77,76,146],[161,160,30],[190,56,173],[182,106,194],[138,135,192],[129,203,98],[54,21,68],[5,51,4],[145,144,23],[90,77,91],[207,205,187],[83,201,18],[181,91,182],[180,90,181],[16,85,17],[205,206,36],[176,148,140],[165,92,39],[245,193,244],[27,159,28],[30,247,161],[174,236,196],[103,54,104],[55,193,8],[111,117,31],[221,189,55],[240,98,99],[142,126,100],[219,166,218],[112,155,26],[198,209,131],[169,135,150],[114,47,217],[224,223,53],[220,45,134],[32,211,140],[109,67,108],[146,43,91],[231,230,120],[113,226,247],[105,63,52],[241,238,242],[124,46,156],[95,78,96],[70,46,63],[116,143,227],[116,123,111],[1,44,19],[3,236,51],[207,216,205],[26,154,22],[165,39,167],[199,200,208],[101,36,100],[43,57,202],[242,20,99],[56,28,157],[124,35,113],[29,160,27],[211,204,210],[124,113,46],[106,43,204],[96,62,77],[227,137,116],[73,41,72],[36,203,142],[235,64,240],[48,49,64],[42,41,74],[214,212,207],[183,42,184],[210,169,211],[140,170,176],[104,105,69],[193,122,168],[50,123,187],[89,96,90],[66,65,107],[179,89,180],[119,101,120],[68,63,104],[234,93,227],[16,15,85],[209,129,49],[15,14,86],[107,55,9],[120,100,121],[153,145,22],[178,88,179],[197,6,196],[89,88,96],[135,138,136],[138,215,172],[218,115,219],[41,42,81],[5,195,51],[57,43,61],[208,171,199],[41,81,38],[224,53,225],[24,144,110],[105,52,66],[118,229,117],[227,34,234],[66,107,69],[10,109,151],[219,48,235],[183,62,191],[142,129,126],[116,111,143],[118,117,50],[223,222,52],[94,19,141],[222,221,65],[196,3,197],[45,220,44],[156,70,139],[188,122,245],[139,71,162],[149,170,150],[122,188,196],[206,216,92],[164,2,167],[242,141,241],[0,164,37],[11,72,12],[12,38,13],[70,63,71],[31,226,111],[36,101,205],[203,206,165],[126,209,217],[98,165,97],[237,220,218],[237,239,241],[210,214,169],[140,171,32],[241,125,237],[179,86,178],[180,85,179],[181,84,180],[182,83,181],[194,201,182],[177,137,132],[184,76,183],[185,61,184],[186,57,185],[216,212,186],[192,214,187],[139,34,156],[218,79,237],[147,123,177],[45,44,4],[208,201,32],[98,64,129],[192,213,138],[235,59,219],[141,242,97],[97,2,141],[240,75,235],[229,24,228],[31,25,226],[230,23,229],[231,22,230],[232,26,231],[233,112,232],[244,189,243],[189,221,190],[222,28,221],[223,27,222],[224,29,223],[225,30,224],[113,247,225],[99,60,240],[213,147,215],[60,20,166],[192,187,213],[243,112,244],[244,233,245],[245,128,188],[188,114,174],[134,131,220],[174,217,236],[236,198,134],[215,177,58],[156,143,124],[25,110,7],[31,228,25],[264,356,368],[0,11,267],[451,452,349],[267,302,269],[350,357,277],[350,452,357],[299,333,297],[396,175,377],[280,347,330],[269,303,270],[151,9,337],[344,278,360],[424,418,431],[270,304,409],[272,310,407],[322,270,410],[449,450,347],[432,422,434],[18,313,17],[291,306,375],[259,387,260],[424,335,418],[434,364,416],[391,423,327],[301,251,298],[275,281,4],[254,373,253],[375,307,321],[280,425,411],[200,421,18],[335,321,406],[321,320,405],[314,315,17],[423,426,266],[396,377,369],[270,322,269],[413,417,464],[385,386,258],[248,456,419],[298,284,333],[168,417,8],[448,346,261],[417,413,285],[326,327,328],[277,355,329],[309,392,438],[381,382,256],[279,429,360],[365,364,379],[355,277,437],[282,443,283],[281,275,363],[395,431,369],[299,297,337],[335,273,321],[348,450,349],[359,446,467],[283,293,282],[250,458,462],[300,276,383],[292,308,325],[283,276,293],[264,372,447],[346,352,340],[354,274,19],[363,456,281],[426,436,425],[380,381,252],[267,269,393],[421,200,428],[371,266,329],[432,287,422],[290,250,328],[385,258,384],[446,265,342],[386,387,257],[422,424,430],[445,342,276],[422,273,424],[306,292,307],[352,366,345],[268,271,302],[358,423,371],[327,294,460],[331,279,294],[303,271,304],[436,432,427],[304,272,408],[395,394,431],[378,395,400],[296,334,299],[6,351,168],[376,352,411],[307,325,320],[285,295,336],[320,319,404],[329,330,349],[334,293,333],[366,323,447],[316,15,315],[331,358,279],[317,14,316],[8,285,9],[277,329,350],[253,374,252],[319,318,403],[351,6,419],[324,318,325],[397,367,365],[288,435,397],[278,344,439],[310,272,311],[248,195,281],[375,273,291],[175,396,199],[312,311,268],[276,283,445],[390,373,339],[295,282,296],[448,449,346],[356,264,454],[337,336,299],[337,338,151],[294,278,455],[308,292,415],[429,358,355],[265,340,372],[352,346,280],[295,442,282],[354,19,370],[285,441,295],[195,248,197],[457,440,274],[301,300,368],[417,351,465],[251,301,389],[394,395,379],[399,412,419],[410,436,322],[326,2,393],[354,370,461],[393,164,267],[268,302,12],[312,268,13],[298,293,301],[265,446,340],[280,330,425],[322,426,391],[420,429,437],[393,391,326],[344,440,438],[458,459,461],[364,434,394],[428,396,262],[274,354,457],[317,316,402],[316,315,403],[315,314,404],[314,313,405],[313,421,406],[323,366,361],[292,306,407],[306,291,408],[291,287,409],[287,432,410],[427,434,411],[372,264,383],[459,309,457],[366,352,401],[1,274,4],[418,421,262],[331,294,358],[435,433,367],[392,289,439],[328,462,326],[94,2,370],[289,305,455],[339,254,448],[359,255,446],[254,253,449],[253,252,450],[252,256,451],[256,341,452],[414,413,463],[286,441,414],[286,258,441],[258,257,442],[257,259,443],[259,260,444],[260,467,445],[309,459,250],[305,289,290],[305,290,460],[401,376,435],[309,250,392],[376,411,433],[453,341,464],[357,453,465],[343,357,412],[437,343,399],[344,360,440],[420,437,456],[360,420,363],[361,401,288],[265,372,353],[390,339,249],[339,448,255]],brows:[[46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107],[276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]],mouth:[[61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]],eyes:[[263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362],[33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]],oval:[[10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]]};var mh=new O(...ut.points[168]),gh=new O(...ut.points[10]).distanceTo(new O(...ut.points[152])),dt={points:ut.points.map(n=>new O(...n).sub(mh).divideScalar(gh)),view:new ve,hidden:[]},Ae=180/Math.PI,de=(n,e=2)=>Number.isFinite(n)?+n.toFixed(e):null,xr=n=>new O(n.x,-n.y,-n.z),je=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),as=n=>new ve().setFromEuler(new We(...n,"YXZ"));function vh(n){let e=n.rot;if(!e||e.length!==16||e.some(s=>!Number.isFinite(s)))return null;let t=new Ee().fromArray(e),i=new Ee().extractRotation(t);return!Number.isFinite(i.determinant())||Math.abs(i.determinant()-1)>.02?null:new ve().setFromRotationMatrix(i).normalize()}function _r(n,e,t){let i=vh(n);if(!i)return null;let{mesh:s,t:r}=n,a=xr(s[168]),o=je(s[10],s[152]);if(!(o>=30&&o<n.s*1.8)||!s.every(q=>Number.isFinite(q.x+q.y+q.z)))return null;let l=new We().setFromQuaternion(i,"YXZ"),c=s[33],h=s[263],u=s[1],d=h.x-c.x,f=h.y-c.y,p=d*d+f*f,m=((u.x-(c.x+h.x)/2)*d+(u.y-(c.y+h.y)/2)*f)/p,y=dt.points,g=(y[1].z-(y[33].z+y[263].z)/2)/y[33].distanceTo(y[263]),x=Math.atan2(m,g),w=l.y*Ae;if(p>120&&Math.abs(l.x*Ae)<29&&Math.abs(x-l.y)*Ae<22&&l.y*x>0&&!n.covered?.some(q=>q==="eyes"||q==="nose")){let q=te((Math.abs(w)-6)/27,0,1)*.56;l.y=l.y*(1-q)+x*q,i.setFromEuler(l)}let S=i.clone().invert(),T=s.map(q=>xr(q).sub(a).multiplyScalar(1/o).applyQuaternion(S)),M=[-l.x*Ae,l.y*Ae,-l.z*Ae];if(M.some(q=>!Number.isFinite(q))||Math.abs(M[1])>103||Math.abs(M[0])>85)return null;let E=e&&r-e.t>0&&r-e.t<.5&&e.segment===n.segment,F=E&&!e.coarse&&Math.abs(e.yaw-M[1])<36,D=F?te(1-Math.exp(-(r-e.t)/(Math.abs(M[1]-e.yaw)>3?.043:.069)),.27,.96):1,G=F?e.view.clone().slerp(i,D):i.clone(),L=new We().setFromQuaternion(G,"YXZ"),P=de(L.y*Ae,1),R=de(-L.x*Ae,1),U=de(-L.z*Ae,1),I=s.some(q=>q.x<0||q.y<0||q.x>=t.w||q.y>=t.h),z=je(s[33],s[263]),X=o<68||z<28,ge=o<46||z<20,ye=Math.abs(P)>53,Ue=Math.abs(P)>30,Ce=!!n.covered?.length,st=E?e.template:null,vt=E?e.frontCount:0,qe=E?e.front:null;Math.abs(P)<15&&Math.abs(R)<22&&!X&&!I&&!Ce?(vt++,qe=T.map((q,Re)=>qe?.[Re]?qe[Re].clone().lerp(q,.2):q.clone()),vt>=3&&(st=qe)):st||(vt=0,qe=null);let _s=T.map((q,Re)=>{let fn=te((Math.abs(P)-26)/40,0,1),pn=Ue&&q.x*Math.sign(P)>.3-.34*fn,Gr=s[Re].x<=0||s[Re].y<=0||s[Re].x>=t.w-1||s[Re].y>=t.h-1;return pn||Gr||n.covered?.includes("eyes")&&q.y>-.085&&q.y<.1||n.covered?.includes("mouth")&&q.y<-.19||n.covered?.includes("nose")&&q.y<0&&q.y>-.25||n.covered?.includes("brows")&&q.y>.015}),Vr=T.map((q,Re)=>{let fn=F?e.points[Re]:null,pn=fn?fn.clone().lerp(q,Math.max(D,.6)):q.clone();return st&&_s[Re]&&!Ce&&!I&&pn.lerp(st[Re],te((Math.abs(P)-30)/30,0,.88)),pn}),Hr=I?"Cropped":ge?"Low detail":Ce?"Hand overlap":X?"Small face":ye?"Profile":Ue?"Three-quarter":"Front";return{points:Vr,view:G,yaw:P,pitch:R,roll:U,netYaw:de(w,2),scale:de(o,0),turnStrength:Math.abs(M[1]),small:X,side:ye,weak:ge,covered:Ce,cropped:I,hidden:_s,frontCount:vt,template:st,front:qe,reason:Hr,t:r,segment:n.segment}}function br(n,e,t){let i=n.profile,s=n.t,r=e&&s-e.t<.47&&e.segment===n.segment,a=r?e.template??e.priorPoints??(!e.coarse&&!e.small&&!e.covered?e.points:null):null,o=r?e.template:null,l=a??dt.points,c=i.dir*i.display,h=as([0,c/Ae,0]),u=l[1].clone().applyQuaternion(h),d=i.dir>0?[33,133]:[263,362],f=i.dir>0?61:291,m=[l[d[0]].clone().lerp(l[d[1]],.5),l[1].clone(),l[f].clone()].map(I=>I.applyQuaternion(h).sub(u)),y=i.points[2],g=0,x=0,w=0;for(let I of[0,2]){let z=m[I],X=i.anchors[I],ge=X.x-y.x,ye=y.y-X.y;g+=z.x*ge+z.y*ye,x+=z.x*ye-z.y*ge,w+=z.x*z.x+z.y*z.y}let S=te(Math.hypot(g,x)/Math.max(w,.001),n.h*.74,n.h*1.18),T=te(Math.atan2(x,g),-.42,.42),M=as([0,0,T]).multiply(h),E=M.clone().invert(),F=l[1].clone().applyQuaternion(M),D=(I,z=0)=>new O((I.x-y.x)/S,(y.y-I.y)/S,z).add(F).applyQuaternion(E),G=i.anchors.some(I=>I.x<1||I.y<1||I.x>=t.w-1||I.y>=t.h-1),L=!G&&!i.covered,P=L?i.anchors.map((I,z)=>D(I,m[z].z)):[],R=L?i.contour.map(I=>D(I)):[],U=l.map(()=>!0);return{points:l,coarse:!0,view:M,yaw:null,range:i.range,dir:i.dir,pitch:null,roll:null,scale:de(S,0),small:n.s<68,side:!0,weak:!0,covered:!!i.covered,cropped:G,hidden:U,template:o,front:o,priorPoints:a,frontCount:o?3:0,measured:P,contour:R,anchorSource:a?"tracked":"reference",confidence:de(i.confidence,3),reason:i.covered?"Hand overlap":G?"Cropped":"Profile estimate",t:s,segment:n.segment}}function Mr(n,e,t){let i=e.follow?n.view.clone():new ve,s=as([e.y/Ae,(t?-1:1)*e.x/Ae,0]);i.premultiply(s);let r=u=>{let d=u.clone().applyQuaternion(i);return[t?-d.x:d.x,-d.y,d.z]},a=n.points.map(r),o=n.measured?.map(r)??[],l=n.contour?.map(r)??[],c=a.map(u=>u[0]),h=a.map(u=>u[1]);return{points:a,measured:o,contour:l,cx:(Math.max(...c)+Math.min(...c))/2,cy:(Math.max(...h)+Math.min(...h))/2}}function Sr(n,e){let t=["# Speaker Lens. Monocular 3D estimate. +Y up. +Z toward lens.","# Normalized to forehead-chin length. Vertex numbers are 1-based.","# Reduced visibility "+n.hidden.flatMap((i,s)=>i?[s+1]:[]).join(" ")];for(let i of n.points)t.push("v "+[i.x,i.y,i.z].map(s=>s.toFixed(6)).join(" "));for(let i of[!1,!0]){t.push("g "+(i?"less_visible":"camera_side"));for(let s of e.tris)s.some(r=>n.hidden[r])===i&&t.push("f "+s.map(r=>r+1).join(" "))}t.push("g irises");for(let i=468;i<478;i++)t.push("p "+(i+1));return t.join(`
`)+`
`}var wr=["Anger","Disgust","Fear","Smile","Neutral","Sadness","Surprise"],yh=n=>Math.max(0,Math.min(1,n)),Tr=n=>Math.round(n*1e3)/1e3,K=(n,e,t)=>yh((n-e)/(t-e));function os(n){let e=!!n?.motionOnly&&!n.logits;if(!n?.blend||!n.face||n.people!==1||n.covered?.length||Math.abs(n.face.turn)>.45||!e&&(!n.logits?.every(Number.isFinite)||n.logits.length!==7)||n.mesh?.length!==478)return null;let t=n.blend,i=p=>[t[p+"Left"]??0,t[p+"Right"]??0],s=p=>i(p).reduce((m,y)=>(m+y)/2),r=p=>Math.min(...i(p)),a=p=>Math.max(...i(p)),o=p=>a(p)-r(p),l=null,c=null;if(!e){let p=Math.max(...n.logits),m=n.logits.map(x=>Math.exp((x-p)/3)),y=m.reduce((x,w)=>x+w),g=m.map((x,w)=>[w,x/y]).sort((x,w)=>w[1]-x[1]);l=g[0][1]-g[1][1]>=.095&&g[0][1]>.35?wr[g[0][0]]:null,c=Object.fromEntries(wr.map((x,w)=>[x,Tr(m[w]/y)]))}let h=Math.min(s("browDown"),r("browDown")*1.4),u=Math.max(t.jawOpen??0,(n.face.open??0)*.9),d=Math.max(s("mouthPress")*2,t.mouthRollUpper*1.9,t.mouthRollLower*1.7,t.mouthPucker*.77),f={smile:K(s("mouthSmile"),.06,.46),broad:K(r("mouthSmile"),.42,.77),lift:K(Math.max(s("browOuterUp"),t.browInnerUp),.26,.58),inner:K(t.browInnerUp,.32,.69),knit:K(h,.065,.28),narrow:K(s("eyeSquint"),.415,.72)*(1-K(r("eyeBlink"),.74,.96)),wide:K(s("eyeWide"),.018,.24),close:K(r("eyeBlink"),.4,.85),wink:Math.min(K(o("eyeBlink"),.29,.65),K(a("eyeBlink"),.56,.87)),part:K(u,.046,.16),open:K(u,.115,.32),shut:1-K(u,.015,.106),tight:K(d,.15,.52)*(1-K(u,.035,.17)),press:K(Math.max(s("mouthPress")*1.9,t.mouthRollUpper,t.mouthRollLower),.07,.29),round:K(Math.max(t.mouthPucker,t.mouthFunnel*1.25),.26,.75),upper:K(Math.max(s("mouthUpperUp"),s("noseSneer")*1.4),.14,.49),sneer:K(Math.max(o("mouthUpperUp"),o("noseSneer")),.12,.35),down:K(s("mouthFrown"),.025,.29),pull:K(s("mouthStretch"),.03,.28),sideways:K(Math.max(t.mouthLeft,t.mouthRight,o("mouthSmile")),.13,.42),tilted:K(o("browOuterUp"),.24,.54),puff:K(t.cheekPuff,.15,.6),flat:1-K(s("mouthSmile"),.09,.36)};return f.rest=1-Math.max(f.knit,f.close,f.lift,f.narrow*.76,f.wide,f.wink,f.tilted),Object.values(f).every(Number.isFinite)?{v:Object.fromEntries(Object.entries(f).map(([p,m])=>[p,Tr(m)])),model:c,leader:l,...e?{motionOnly:!0}:{}}:null}var xh={smile:"Lift lip corners",broad:"Widen smile",lift:"Lift brows",inner:"Raise inner brows",knit:"Draw brows together",narrow:"Narrow eyes",wide:"Open eyes wider",close:"Close eyes",wink:"Close one eye",part:"Part lips",open:"Lower jaw",shut:"Close mouth",tight:"Firm lips",press:"Press lips",round:"Round lips",upper:"Raise upper lip",sneer:"Lift one side of lip",down:"Lower corners",pull:"Stretch lips sideways",sideways:"Pull one corner",tilted:"Lift one brow",puff:"Puff cheeks",flat:"Relax corners",rest:"Relax brow and eyes"},_h={Neutral:"rest flat",Smile:"smile",Surprise:"lift wide part",Anger:"knit narrow tight shut press",Disgust:"upper narrow flat",Fear:"inner wide pull",Sadness:"inner down",Delight:"smile lift part",Amusement:"smile narrow",Laughter:"broad narrow open","Wry smile":"smile sideways","Suppressed smile":"smile press shut","Worried smile":"smile inner knit","Playful wink":"wink smile",Relief:"close smile",Awe:"lift round part",Alarm:"knit wide part",Disbelief:"tilted wide",Doubt:"tilted narrow",Concern:"inner knit flat",Frustration:"knit press shut",Grimace:"pull upper narrow",Skepticism:"tilted sideways",Disapproval:"down narrow",Pout:"round down",Exasperation:"lift close","Mock outrage":"knit wide round","Sly grin":"sideways smile narrow","Tensed grin":"smile pull knit","Puffed cheeks":"puff shut"},en=Object.fromEntries(Object.entries(_h).map(([n,e])=>[n,e.split(" ")]));function ls(n,e){let t=en[e];if(!Array.isArray(t))return null;let i=t.map(s=>({key:s,label:xh[s],value:n?n.v[s]:null,met:!!n&&n.v[s]>=bh(s)}));return{name:e,items:i,hit:i.filter(s=>s.met).length,missing:!n}}var bh=n=>({press:.32,narrow:.42,smile:.54,shut:.62,flat:.6,upper:.6,wide:.5,open:.48,rest:.64})[n]??.52;var Mh=["#81afff","#ffdb29","#ff5d58","#ff8271","#c895ff","#ff88d1","#9ac4ff","#ffae57","#ff91bc","#ffe461","#c8a0ff","#ffc8a0","#eebcff","#ff797e","#c9dcff","#af8cff","#ff6962","#8587ff","#f7b3ff","#ffa4ab","#e49252","#ffe38b","#a988eb","#ff786e","#dd9dff","#a3a2ff","#da7182","#fff39a","#fa8f47","#f297ed"],Sh=Object.fromEntries(Object.keys(en).map((n,e)=>[n,Mh[e]])),qn=n=>Sh[n]??{Mixed:"#b4b5c3","Brows knit":"#ff987b",Wink:"#ff70aa","Eyes closed":"#b2afee","Brows up":"#ff6272","Rounded lips":"#c69bff","Lips pressed":"#f1ab5e","Eyes narrow":"#5595ff","Parted lips":"#f69b7f","Mouth open":"#a4b9ff","Eyes wide":"#9e83ff"}[n]??"#8f98a9";var le="#f5f3eb",oe="#acb6c7",tt="#7caeff",nt="#f9d360",ft="#ff7169",Er="#c1a3ff",Pt="#f2d3a0",tn="#343b47",Lt=n=>[tt,nt,ft,Er,"#ff99bf","#a0cf93"][(n-1)%6]||Pt,se=(n,e=1)=>Number.isFinite(n)?n.toFixed(e):"—",nn=n=>Number.isFinite(n)?se(n,0)+"%":"—",pt=n=>Number.isFinite(n)?Math.round(n)+"°":"—",it=(n,e=1)=>{let t=Math.floor(Math.max(0,n||0)*10**e+1e-5)/10**e;return String(Math.floor(t/60)).padStart(2,"0")+":"+(t%60).toFixed(e).padStart(e+3-(e===0?1:0),"0")};function H(n,e,t,i,s,r=le,a=500,o="left",l=1e3,c=!1){n.font=a+" "+s+"px "+(c?'Consolas, "SFMono-Regular",monospace':'"Segoe UI","PingFang SC","Microsoft Yahei",Arial,sans-serif'),n.textAlign=o,n.textBaseline="middle",n.fillStyle=r,n.fillText(e,t,i,Math.max(1,l))}function et(n,e,t,i,s,r,a){n.beginPath(),n.roundRect(e,t,i,s,r),n.fillStyle=a,n.fill()}function Me(n,e,t,i=1){e.length&&(n.strokeStyle=t,n.lineWidth=i,n.beginPath(),e.forEach((s,r)=>r?n.lineTo(s[0],s[1]):n.moveTo(s[0],s[1])),n.stroke())}function Qe(n,e,t,i,s){n.fillStyle=s,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}function Dt(n,e,...t){let i=n.clientWidth,s=n.clientHeight;if(!i||!s)return;let r=te(devicePixelRatio,1,2),a=Math.round(r*i),o=Math.round(r*s);(n.width!==a||n.height!==o)&&(n.width=a,n.height=o);let l=n.getContext("2d");l.setTransform(a/i,0,0,o/s,0,0),l.clearRect(0,0,i,s),l.save(),e(l,i,s,...t),l.restore()}var Ar={x:0,y:0,follow:!0},wh=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function sn(n,e,t,i,s,r=Ar,a=!1,o=!1,l=!0){if(!i||((i===dt||i.coarse&&i.points.length===468)&&(s=ut),!s))return;let{points:c,cx:h,cy:u,measured:d,contour:f}=Mr(i,r,a),p=o?e/2:e*.55,m=t*.494,y=Math.max(...c.map(L=>L[1]))-Math.min(...c.map(L=>L[1])),g=Math.max(...c.map(L=>L[0]))-Math.min(...c.map(L=>L[0])),x=Math.min(e*(o?.99:.695)/Math.max(.65,g),t*(o?.98:.91)/Math.max(.87,y)),w=c.map(([L,P,R])=>[p+x*(L-h),m+x*(P-u),R*x]),S=i.hidden;if(!o&&l){n.save(),n.translate(p,m);let L=Math.min(e*.36,t*.46);n.lineWidth=1,n.strokeStyle="#333740";for(let P of[1,1.1])n.beginPath(),n.ellipse(0,0,L*P,L*P*.285,-.115,0,Math.PI*2),n.stroke();for(let P of[-1,1])for(let R of[-1,1]){let U=Math.min(e*.37,L*1.1),I=t*.43;Me(n,[[P*(U-13),R*I],[P*U,R*I],[P*U,R*(I-13)]],"#53525a")}Me(n,[[-e*.41,0],[e*.405,0]],"#30343b"),Me(n,[[0,-t*.495],[0,t*.495]],"#30343b");for(let P=-8;P<=8;P++)for(let R of[-1,1])Me(n,[[e*.417*R,t*P/20],[e*.417*R-R*(P%4?3:7),t*P/20]],"#4b4d52");n.restore()}let T=[],M=new Set,E=a?1:-1;for(let L of s.tris){let[P,R,U]=L,I=w[P],z=w[R],X=w[U],ge=wh(I,z,X)*E;if(ge<1e-4)continue;let ye=((z[1]-I[1])*(X[2]-I[2])-(X[1]-I[1])*(z[2]-I[2]))*E,Ue=((z[2]-I[2])*(X[0]-I[0])-(X[2]-I[2])*(z[0]-I[0]))*E,Ce=Math.hypot(ye,Ue,ge),st=te((-.56*ye-.54*Ue+.57*ge)/Ce,0,1),vt=S[P]||S[R]||S[U],qe=I[2]+z[2]+X[2];T.push({a:I,b:z,d:X,lum:st,z:qe,dim:vt}),M.add(P),M.add(R),M.add(U)}let F=te(x/312,.7,1.65),D=o?.38:.68*F;n.lineJoin="round",T.sort((L,P)=>L.z-P.z);for(let{a:L,b:P,d:R,lum:U,z:I,dim:z}of T){n.beginPath(),n.moveTo(L[0],L[1]),n.lineTo(P[0],P[1]),n.lineTo(R[0],R[1]),n.closePath();let X=Math.round(U*52+Math.pow(U,18)*42);n.fillStyle=z?"rgb(33,36,44)":"rgb("+(26+X)+","+(26+X*.88)+","+(28+X*.69)+")",n.fill(),n.strokeStyle=z?"rgba(163,172,190,.52)":"rgba(255,217,156,"+(.29+U*.35)+")",n.lineWidth=D,n.stroke()}function G(L,P,R){n.beginPath();for(let[U,I]of L)if(!(!w[U]||!w[I]||S[U]||S[I])&&!(U<468&&!M.has(U)&&!M.has(I))){if(U>=468){let z=U<473?[33,133]:[263,362];if(!z.some(X=>M.has(X))||!o&&Math.abs(w[z[0]][0]-w[z[1]][0])<.04*x)continue}n.moveTo(w[U][0],w[U][1]),n.lineTo(w[I][0],w[I][1])}n.lineWidth=o?.7:R*F,n.strokeStyle=P,n.stroke()}if(G(s.oval,"#eed0a9",1.1),G(s.brows,"#ffe0a8",1.25),G(s.eyes,"#fff1d0",1.4),G(s.mouth,"#ffd29b",1.25),i.coarse&&r.follow&&d.length){let L=P=>[p+x*(P[0]-h),m+x*(P[1]-u)];for(let P=1;P<f.length;P++){let R=f[P-1],U=f[P];Math.abs(R[1]-U[1])>.04||Me(n,[L(R),L(U)],Pt,o?1.05:2.4*F)}d.forEach((P,R)=>{let[U,I]=L(P);Qe(n,U,I,o?1.5:5*F,"#111927"),Qe(n,U,I,o?1:3.3*F,[tt,nt,ft][R])})}if(!o)for(let L of M){let[P,R]=w[L];Qe(n,P,R,(S[L]?.76:1.01)*F,S[L]?"#8490a2":"#fff2cb")}}function Cr(n,e,t,i,s,r=16/9,a=!1){if(!i?.length)return;let o=i.flatMap(y=>y.h),l=o.map(y=>y[0]*r),c=o.map(y=>y[1]),h=Math.min(...l),u=Math.min(...c),d=Math.max(...l),f=Math.max(...c),p=Math.min(e*.88/Math.max(.001,d-h),t*.87/Math.max(.001,f-u)),m=y=>[e*.5+(s?-1:1)*p*(y[0]*r-(h+d)/2),t*.5+p*(y[1]-(u+f)/2)];n.save(),n.beginPath(),n.rect(0,0,e,t),n.clip(),n.lineCap="round",n.lineJoin="round";for(let[y,g]of i.entries()){let x=g.h.map(m),w=te(g.s*p*.15,a?1:2,a?4:10),S=y?nt:tt,T=g.trail.map(E=>m(E.p));T.slice(1).forEach((E,F)=>{n.globalAlpha=.1+.77*(F+1)/T.length,Me(n,[T[F],E],S,1.9)}),n.globalAlpha=1,Me(n,[0,1,2,5,9,13,17,0].map(E=>x[E]),S,w*.5),n.fillStyle=S+"78",n.fill();for(let E of[1,5,9,13,17]){let F=x.slice(E,E+4);Me(n,F,S,w*1.4),Me(n,F,"#272e3b",w*.83)}x.forEach(([E,F],D)=>Qe(n,E,F,D===0?w*.59:D%4?.21*w:.36*w,D%4?le:S))}n.restore()}function rn(n,e,t,i,s,r,a,o){if(o)i.seen?.length&&Cr(n,e,t,i.seen,r,a,!0);else if(sn(n,e,t,i.model,s,Ar,r,!0,!1),Number.isFinite(i.x)&&Number.isFinite(i.y)){let l=e*.35,c=t*.26,h=1,u=t-c-1;et(n,h,u,l,c,2,"#131720"),n.strokeStyle="#97a2b4",n.lineWidth=.7,n.strokeRect(h,u,l,c),Qe(n,h+(r?1-i.x:i.x)*l,u+i.y*c,2.5,Lt(i.id))}}function Rr(n,e,t,i,s,r,a,o,l,c,h){n.save(),n.beginPath(),n.rect(i-2,s-2,e+4,t+4),n.clip();let u=r.filter(f=>f.t>a-6.25&&f.t<=a+.03);n.lineCap="round",n.lineJoin="round";let d=null;for(let f of u){let p=o(f);if(!Number.isFinite(p)){d=null;continue}let m=i+e*(1-(a-f.t)/6),y=s+t*(1-te((p-l)/(c-l),0,1));d&&f.t-d[2]<.31?Me(n,[d,[m,y]],h,1.8):Qe(n,m,y,1.6,h),d=[m,y,f.t]}d&&a-d[2]<.34&&Qe(n,d[0],d[1],2.7,h),n.restore()}function Th(n,e,t,i,s){for(let r=0;r<7;r++)Me(n,[[e+r*i/6,t],[e+r*i/6,t+s]],"#2d333c");for(let r=0;r<3;r++)Me(n,[[e,t+r*s*.5],[e+i,t+r*s*.5]],tn)}function Yn(n,e,t,i){let s=i.selected,r=s?.history,a=e*.305,o=te(t/176,.8,1.2),l=s?.label??(s?.visible?"View limited":"No live reading");H(n,_(l),15,18*o,18*o,s?.label?qn(s.label):oe,620,"left",e*.69),H(n,s?.label?se(r.current.duration)+" s":"—",e-15,18*o,16*o,le,600,"right",e*.25,!0);let c=a*.5+4,h=78*o,u=Math.min(34*o,(a-21)/2);n.lineWidth=7*o,n.strokeStyle=tn,n.beginPath(),n.arc(c,h,u,0,Math.PI*2),n.stroke();let d=-Math.PI/2;for(let S of r?.share??[]){let T=d+S.percent*.02*Math.PI;n.strokeStyle=qn(S.label),n.beginPath(),n.arc(c,h,u,d,T),n.stroke(),d=T}let f=r?.share.find(S=>S.label===s?.label);H(n,nn(f?.percent),c,h-5*o,14*o,le,650,"center",u*1.65),H(n,_("Time share"),c,h+10*o,10.5*o,oe,450,"center",u*1.7);let p=a+12,m=e-p-15;H(n,_("Movement strength"),p,43*o,11.5*o,oe,500,"left",m-45),H(n,"−6 s",e-14,43*o,11*o,oe,500,"right",43,!0),Th(n,p,56*o,m,52*o);let y=s?.goal?.items?.slice(0,3)??[{key:"smile",label:"Smile"},{key:"lift",label:"Brows"},{key:"open",label:"Opening"}];y.forEach(({key:S,label:T},M)=>{let E=[nt,ft,tt][M];Rr(n,m,52*o,p,56*o,s?.recent??[],i.sampleTime??i.t,D=>D.signals?.[S],0,1,E);let F=p+M*m/y.length;Qe(n,F+2,122*o,3,E),H(n,_(T),F+10,122*o,11*o,le,500,"left",m/y.length-12)}),H(n,se(r?.tracked)+" s",c,130*o,11.5*o,le,550,"center",a-8);let g=r?.recent??[],x=Math.max(0,(i.sampleTime??i.t)-10),w=e-32;et(n,16,145*o,w,6*o,2,tn);for(let S of g){if(!S.label||S.end<x)continue;let T=16+w*(Math.max(S.start,x)-x)/Math.max(1,i.t-x),M=16+w*(S.end-x)/Math.max(1,i.t-x);M>T&&et(n,T,145*o,M-T,6*o,1,qn(S.label))}H(n,_("Tracked")+" "+se(r?.tracked)+" s",16,166*o,12*o,oe,500,"left",e/2-18),H(n,_("Missing")+" "+se(r?.missing)+" s",e-16,166*o,12*o,oe,500,"right",e/2-18)}function $n(n,e,t,i,s){let r=i.selected,a=r?.g,o=te(t/176,.8,1.2),l=a?.label||a?.issue||(r?.seen?.length?"Hand in view":a?.wrists?"Wrists in view":"No hand in view");H(n,_(l),15,18*o,18*o,a?.n?Pt:oe,620,"left",e*.72);let c=a?.shapeSince;H(n,c!=null?se((i.sampleTime??i.t)-c)+" s":"—",e-15,18*o,15*o,le,600,"right",e*.22,!0);let h=i.size[0]/i.size[1];if(n.save(),n.translate(7,36*o),Cr(n,e*.47,126*o,r?.seen,s,h),!r?.seen?.length){for(let f of[1,2,3])n.strokeStyle="#323a48",n.lineWidth=1,n.beginPath(),n.arc(e*.22,60*o,o*15*f,0,Math.PI*2),n.stroke();H(n,"—",e*.22,60*o,20,oe,500,"center")}n.restore();let u=a?.n===2;[[_("Spread"),a?.opening??a?.hands?.[0]?.opening,"×",nt],[_(u?"Spacing":"Sweep"),u?a?.span:a?.sweep,"×",tt],[_("Tip gap"),a?.gapPx," px",ft]].forEach(([f,p,m,y],g)=>{let x=(55+39*g)*o;H(n,f,e*.505,x,12.5*o,oe,500,"left",e*.25),H(n,Number.isFinite(p)?se(p,g===2?0:1)+m:"—",e-15,x,14.5*o,le,600,"right",e*.24-8,!0);let w=e*.495-15;et(n,e*.505,x+13*o,w,3,1,tn),p>0&&et(n,e*.505,x+13*o,w*Math.min(p/[3,3,20][g],1),3,1,y)})}function Zn(n,e,t,i){let{current:s,count:r}=i.voice,a=te(t/176,.8,1.2),o=[["Power","db",s?.db," dBFS",-60,0,tt],["Pitch","hz",s?.hz," Hz",70,425,ft],["Pace","rate",s?.rate," "+_("peaks/s"),0,6,nt],["Pauses","gap",r,"",0,1.3,Er]],l=Math.min(76,e*.23),c=e-Math.min(e*.32,99);o.forEach(([h,u,d,f,p,m,y],g)=>{let x=(23+43*g)*a;H(n,_(h),15,x,13*a,le,550,"left",l-19),Me(n,[[l,x+11*a],[c,x+11*a]],tn),Rr(n,c-l,26*a,l,x-13*a,i.audio,i.t,w=>w[u],p,m,y),H(n,Number.isFinite(d)?se(d,u==="rate"?1:0)+f:"—",e-15,x,13*a,y,630,"right",e-c-19,!0)})}var Nt=n=>n?.coarse&&!n.covered&&!n.cropped?(n.dir<0?"←":"→")+n.range.join("–")+"°":pt(n?.yaw);function Kn(n){return[["Turn",n?.yaw],["Nod",n?.pitch],["Tilt",n?.roll]]}function Jn(n,e=!1){if(e)return _("Reference model · rotate to inspect");let t=n?.model;return t?t.coarse?(t.covered||t.cropped?_("View limited"):_(t.contour.length?"Side contour":"Three anchors"))+" · "+_(t.anchorSource==="tracked"?"Previous shape":"Reference shape"):[_("478 face landmarks"),t.scale+" px",t.small?_("Step closer for details"):t.hidden.some(Boolean)?_("Dim points estimated"):null].filter(Boolean).join(" · "):_("No face in view")}function jn(n){let e=n.selected?.goal;if(e)return _(e.name)+" · "+(e.missing?_("Front view needed"):e.hit+"/"+e.items.length+" · "+_(e.items.find(i=>!i.met)?.label||"Match"));let t=n.selected?.history?.share??[];return t.length?t.slice(0,2).map(i=>_(i.label)+" "+nn(i.percent)).join("   ·   "):_("Turn sideways slowly after facing front.")}function Qn(n){return n.ambiguous&&!n.selected?.g?.n?_("Other hands unassigned"):_(n.selected?.g?.advice||"Keep the full gesture in view")}function ei(n){let e=n.voice;return e.on?e.total==null?_("No sound"):_("Pauses")+" "+se(e.total,2)+" s · "+nn(e.percent)+(e.ongoing?" · "+se(e.ongoing)+" s":""):_("Choose microphone before starting")}function ti(n){let e=n?.faceDetail;return[["Lip gap",e?.lip],["Near eye",e?.eye],["Nose width",e?.alar],["Left cheek",e?.cheekA],["Right cheek",e?.cheekB],["Ear tilt",e?.ears]]}var ni=(n,e,t,i,s,r)=>{n.save(),n.translate(e,t),n.beginPath(),n.rect(0,0,i,s),n.clip(),r(),n.restore()},ii=(n,e,t,i,s)=>et(n,e,t,i,s,17,"#191c22");function Ir(n,e,t,i,s,r){let a=n.getContext("2d",{alpha:!1}),o=n.width/1920;a.setTransform(o,0,0,o,0,0),a.fillStyle="#0c0e12",a.fillRect(0,0,1920,1080),H(a,"Speaker Lens",30,34,26,le,650),H(a,"S P E A K K A I",210,35,13,Pt,620),H(a,_("Speakers")+"   "+t.count,970,34,18,oe,550,"center"),H(a,it(t.t,1),1886,35,24,le,650,"right",230,!0);let l=1038,c=584,h=28,u=66;if(ii(a,h,u,l,c),e){let y=e.videoWidth||e.width,g=e.videoHeight||e.height;if(y&&g){a.save(),a.translate(h+l/2,u+c/2),a.scale(r?-1:1,1);let x=Math.min(l/y,c/g);a.drawImage(e,-y*x/2,-g*x/2,y*x,g*x),a.restore()}}let d=t.selected;ii(a,1082,66,810,584),H(a,_("Face in 3D")+(d?"    /    "+_("Speaker")+" "+d.id:""),1108,101,22,le,640),H(a,d?.model?_(d.model.reason):_("No face in view"),1866,101,19,Pt,550,"right"),ni(a,1184,122,608,438,()=>sn(a,608,438,d?.model,i,s,r)),Kn(d?.model).forEach(([y,g],x)=>{H(a,_(y),1119,209+x*105,18,oe),H(a,x===0?Nt(d?.model):pt(g),1118,246+x*105,35,[tt,nt,ft][x],640,"left",110,!0)}),ti(d).forEach(([y,g],x)=>{H(a,_(y),1863,170+x*61,16,oe,500,"right",132),H(a,g==null?"—":se(g)+(x===5?"°":"%"),1863,195+x*61,20,le,620,"right",125,!0)}),H(a,Jn(d),1488,598,19,oe,550,"center",770),H(a,_("View")+"  /  "+(s.follow?_("Follow"):pt(s.x)),1488,627,15,oe,550,"center");let f=r?t.shown.slice().reverse():t.shown;f.length||H(a,_("No face in view"),965,704,18,oe,500,"center");let p=1878/Math.max(1,f.length)-14;for(let[y,g]of f.entries()){let x=28+(p+14)*y;ii(a,x,665,p,75),g.id===d?.id&&et(a,x+2,679,4,48,2,Lt(g.id)),ni(a,x+13,670,70,65,()=>rn(a,70,65,g,i,r,t.size[0]/t.size[1],!1)),H(a,_("Speaker")+" "+g.id+"    "+Nt(g.model),x+94,688,19,Lt(g.id),650,"left",p-190),H(a,_(g.label||g.model.reason)+"   /   "+_(g.g?.label||(g.seen?.length?"Hand in view":g.g?.wrists?"Wrists in view":"No hand in view")),x+94,717,18,le,530,"left",p-190),ni(a,x+p-94,670,81,64,()=>rn(a,81,64,g,i,r,t.size[0]/t.size[1],!0))}[["Expression",Yn,jn(t),d?.goal?_(d.goal.name):d?_("Speaker")+" "+d.id:""],["Gestures",$n,Qn(t),d?.moves?.length?d.moves.slice(-2).map(y=>_(y.label)+" "+se(y.duration)+" s").join("   ·   "):""],["Voice",Zn,ei(t),t.voice.on?_(t.peak>1?"Shared audio":"One voice track"):_("Mic off")]].forEach(([y,g,x,w],S)=>{let T=28+626*S;ii(a,T,756,612,300),H(a,_(y),T+23,786,23,le,650),H(a,w,T+589,786,16,oe,550,"right",390),ni(a,T+4,802,604,214,()=>{a.scale(1.28,1.22),g(a,604/1.28,175,t,r)}),H(a,x,T+23,1033,17,le,530,"left",567)})}function si(n,e){let t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e4)}var Ft=()=>new Date().toISOString().slice(0,19).replaceAll(":","-");function Ut(){return!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream?"":["video/mp4;codecs=avc1.640033,mp4a.40.2","video/mp4;codecs=avc1.4D4033,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find(n=>MediaRecorder.isTypeSupported(n))||""}function Pr(n,e,t,i){let s=n.captureStream(30);e&&s.addTrack(e.clone());let r=()=>s.getTracks().forEach(d=>d.stop()),a,o=[],l=0,c=!1,h=!1;try{let d=Ut();e||(d=d.split(",")[0]),a=new MediaRecorder(s,{mimeType:d,videoBitsPerSecond:n.width===3840?22e6:83e5,audioBitsPerSecond:16e4})}catch(d){throw r(),d}let u=()=>{if(h)return;h=!0,r();let d=a.mimeType||Ut(),f=l?new Blob(o,{type:d}):null;o=[],t({blob:f,error:c||!f,audio:!!e,ext:d.startsWith("video/mp4")?"mp4":"webm",w:n.width,h:n.height})};a.ondataavailable=d=>{!d.data?.size||h||(o.push(d.data),l+=d.data.size,l>410*1024*1024&&a.state==="recording"&&i())},a.onerror=()=>{c=!0,setTimeout(u,350)},a.onstop=u;try{a.start(1e3)}catch(d){throw r(),d}return{stop:()=>{a.state!=="inactive"&&a.stop()},stream:s}}var Lr=n=>[n.x,n.y,n.z],Eh=n=>{if(!n)return null;let{points:e,view:t,front:i,template:s,priorPoints:r,hidden:a,measured:o,contour:l,...c}=n,h=new Float32Array(e.length*3);for(let u=0;u<e.length;u++)e[u].toArray(h,u*3);return{...c,xyz:h,view:t.toArray(),hidden:Uint8Array.from(a),measured:o?.map(Lr),contour:l?.map(Lr)}};function Ah(n,e,t){let{selected:i,shown:s,voice:r,practice:a,peak:o,origin:l,size:c}=n;return{t:n.sampleTime,origin:l,size:c,peak:o,practice:a,mirror:t,zh:Ie,angle:{...e},selected:i?.id,voice:r,ambiguous:n.ambiguous,people:s.map(h=>({id:h.id,x:h.x,y:h.y,label:h.label,seen:h.seen,g:h.g,history:h.history,goal:h.goal,row:h.row,moves:h.moves,faceDetail:h.faceDetail,model:Eh(h.model)}))}}var ri=class{constructor(e){Object.assign(this,e),this.frames=[],this.moments=[],this.chunks=[],this.bytes=0,this.size=0,this.native=null}start(e,t,i,s){if(this.callback=i,this.full=s,this.file)return;let r=Ut();t||(r=r.split(",")[0]);let a=new MediaStream([...e.getVideoTracks(),...t?e.getAudioTracks():[]].map(l=>l.clone()));this.native=a;let o;try{o=this.recorder=new MediaRecorder(a,{mimeType:r,videoBitsPerSecond:67e5,audioBitsPerSecond:16e4}),o.ondataavailable=l=>{l.data.size&&(this.chunks.push(l.data),this.size+=l.data.size,this.size>385*1024*1024&&!this.ended&&s())},o.onstop=()=>{this.release();let l=o.mimeType||r,c=this.size?new Blob(this.chunks,{type:l}):null;this.chunks=[],this.file=c,this.extension=l.startsWith("video/mp4")?"mp4":"webm",this.ended||s(),i(this)},o.onerror=()=>{this.ended||s()},o.start(1e3)}catch(l){throw this.release(),l}}add(e,t,i){if(this.ended)return;let s=Ah(e,t,i);this.frames.push(s),this.bytes+=650+s.people.reduce((r,a)=>r+6500+(a.model?.xyz.byteLength??0)+a.seen.length*1200,0),(this.bytes>110*1024*1024||e.t>900)&&this.full()}release(){this.native?.getTracks().forEach(e=>e.stop()),this.native=null}stop(e,t){this.ended||(this.ended=!0,this.duration=e,this.sound=t.export(e),this.recorder?this.recorder.state!=="inactive"&&this.recorder.stop():queueMicrotask(()=>this.callback(this)))}payload(){return{file:this.file,offset:this.offset,frames:this.frames,top:this.top,sound:this.sound,width:this.width,duration:this.duration}}};function Dr(n,e,t){let i,s,r=!1;try{i=new Worker(rt("encode.js"))}catch{return queueMicrotask(()=>t(null,"init")),()=>{}}let a=(l,c)=>{r||(r=!0,clearTimeout(s),i.terminate(),t(l,c))},o=()=>{clearTimeout(s),s=setTimeout(()=>a(null,"timeout"),12e4)};o(),i.onerror=()=>a(null,"encode"),i.onmessageerror=()=>a(null,"encode"),i.onmessage=({data:l})=>{l.type==="progress"?(o(),e(l.percent)):l.type==="done"?a(l.movie):l.type==="failed"&&a(null,l.reason)};try{i.postMessage(n.payload())}catch{queueMicrotask(()=>a(null,"init"))}return()=>a(null,"cancel")}var Xe=Number.isFinite,an=n=>Array.isArray(n)&&n.length>=2&&Xe(n[0])&&Xe(n[1])&&n[0]>.025&&n[0]<.975&&n[1]>.025&&n[1]<.975,on=(n,e=2)=>Xe(n)?+n.toFixed(e):null,mt=(n,e,t)=>n>=e&&n<=t,cs=(n,e)=>Xe(n.blend?.[e])?n.blend[e]:null,kt=n=>({reason:n,lipGap:null,press:null,pucker:null,alar:null,left:null,right:null,earTilt:null,earStatus:n}),Nr=[{key:"lipGap",title:"Lips",unit:"%",name:"Lip opening",scale:[0,37],ink:"#be2422",line:"#ff555c",points:[13,14,61,291]},{key:"alar",title:"Nostril area",unit:"%",name:"Nose width",scale:[27,50],ink:"#164fcf",line:"#5195ff",points:[98,327]},{key:"left",title:"Cheeks",unit:"%",name:"Eye to cheek",scale:[17,56],ink:"#7532ad",line:"#c594ff",points:[50,101,205,280,330,425]},{key:"earTilt",title:"Ears",unit:"°",name:"Ear line tilt",scale:[-30,30],ink:"#795500",line:"#ffdf28",points:[]}];function Ch(n,e){if(!n?.length)return()=>!1;let t=s=>[s[0]*e,s[1]],i=n.filter(s=>s?.length===21).map(s=>s.map(t));return s=>{let[r,a]=t(s);for(let o of i){let l=Math.max(Math.hypot(o[5][0]-o[17][0],o[5][1]-o[17][1]),Math.hypot(o[0][0]-o[9][0],o[0][1]-o[9][1])*.78),c=(h,u,d)=>{let f=u[0]-h[0],p=u[1]-h[1],m=Math.max(0,Math.min(1,((r-h[0])*f+(a-h[1])*p)/(f*f+p*p+1e-9)));return Math.hypot(r-h[0]-f*m,a-h[1]-p*m)<d*l};if(c(o[0],o[9],.46)||c(o[5],o[17],.24))return!0;for(let h=1;h<21;h++)if(c(o[h%4===1?0:h-1],o[h],h%4===1?.22:.17))return!0}return!1}}function hs(n,e){let t=n?.mesh;if(n?.people!==1||t?.length!==478||!(e>0))return kt(n?.people>1?"multiple":"absent");if(![33,263,168,2,1].every(M=>an(t[M])))return kt("cropped");let i=(t[263][0]-t[33][0])*e,s=t[263][1]-t[33][1],r=Math.hypot(i,s),a=(M,E)=>((E[0]-M[0])*e*i+(E[1]-M[1])*s)/(r*r),o=(M,E)=>((E[1]-M[1])*i-(E[0]-M[0])*e*s)/(r*r),l=(M,E)=>Math.hypot((E[0]-M[0])*e,E[1]-M[1])/r,c=n.detailHeight===1080?32/1080:.044;if(r<c||i<r*.7||!Xe(r))return kt("scale");let h=Ch(n.hands,e),u=Math.abs(t[263][2]-t[33][2])*e/r,d=o(t[168],t[2]),f=!Xe(u)||u>.26||Math.abs(n.face?.turn??1)>.32||!mt(d,.26,.74)||!mt(a(t[33],t[1]),.25,.75),p=n.covered??[];if(p.includes("eyes")||[33,263,168].some(M=>h(t[M])))return kt("overlap");if(f)return kt("turned");let m=kt(null),y=M=>M.every(E=>an(t[E])&&!h(t[E]));if(!p.includes("mouth")&&y(Nr[0].points)){m.lipGap=on(100*l(t[13],t[14]));let M=cs(n,"mouthPressLeft"),E=cs(n,"mouthPressRight");m.press=Xe(M)&&Xe(E)?on((M+E)/2,4):null,m.pucker=cs(n,"mouthPucker")}if(!p.includes("nose")&&y(Nr[1].points)){let M=l(t[98],t[327]);mt(M,.19,.65)&&(m.alar=on(100*M))}let g=(M,E)=>{if(!y(E))return null;let F=E.reduce((D,G)=>D+o(t[M],t[G]),0)/E.length;return mt(F,.08,.75)?on(100*F):null};m.left=g(263,[280,330,425]),m.right=g(33,[50,101,205]);let x=n.pose?.[8],w=n.pose?.[7],S=n.pose?.[0],T=n.earConfidence;return m.earStatus="untracked",an(x)&&an(w)&&an(S)&&T?.length===2&&T.every(M=>Xe(M)&&M>=.8)&&(m.earStatus="alignment",h(x)||h(w)?m.earStatus="overlap":l(S,t[1])<.38&&mt(a(x,w),1.05,2.4)&&mt(a(x,t[33]),-.08,.67)&&mt(a(t[263],w),-.08,.67)&&Math.abs(o(t[33],x))<.56&&Math.abs(o(t[263],w))<.56&&Math.abs(o(x,w))<.34&&u<.215&&Math.abs(n.face.turn)<.26&&(m.earStatus="tracked",m.earTilt=on(Math.atan2(w[1]-x[1],(w[0]-x[0])*e)*180/Math.PI),m.earConfidence=T)),m}var Rh=Number.isFinite,Ih=n=>Math.max(0,Math.min(1,n));var Ph=n=>+n.toFixed(4);function Lh(n,e){let t=new Set;if(!n.mesh||!n.hands.length)return[];let i=a=>[a[0]*e,a[1]],s=(a,o)=>Math.hypot(a[0]-o[0],a[1]-o[1]),r={eyes:[33,133,159,145,263,362,386,374,468,473],brows:[105,334,70,300,107,336],mouth:[61,291,13,14,0,17,37,267,84,314],nose:[1,4,98,327]};for(let a of n.hands){let o=a.map(i),l=Math.max(s(o[5],o[17]),s(o[0],o[9])*.78),c=(h,u,d,f)=>{let p=d[0]-u[0],m=d[1]-u[1],y=Ih(((h[0]-u[0])*p+(h[1]-u[1])*m)/(p*p+m*m+1e-9));return s(h,[u[0]+y*p,u[1]+y*m])<=f};for(let[h,u]of Object.entries(r))for(let d of u){let f=i(n.mesh[d]),p=c(f,o[0],o[9],l*.43)||c(f,o[5],o[17],l*.22);for(let m=1;m<21&&!p;m++)p=c(f,o[m%4===1?0:m-1],o[m],l*(m%4===1?.2:.145));if(p){t.add(h);break}}}return[...t]}function ai(n,e){let t=n.mesh,i=Array(7).fill(null),s=o=>[o[0]*e,o[1]],r=(o,l)=>Math.hypot(o[0]-l[0],o[1]-l[1]);if(t?.length===478&&Math.abs(n.face.turn)<.58){let o=t.map(s),l=o[33],c=o[263],h=r(l,c);if(h>.033){let u=(p,m)=>((o[p][1]-o[m][1])*(c[0]-l[0])-(o[p][0]-o[m][0])*(c[1]-l[1]))/(h*h),d=u(33,105),f=u(263,334);i[0]=(d+f)/2,i[1]=(u(145,159)+u(374,386))/2,i[2]=Math.abs(u(14,13)),i[3]=(u(13,61)+u(14,291))/2,i[4]=r(o[61],o[291])/h,i[5]=Math.abs(d-f)}}n.covered=Lh(n,e),n.covered.includes("mouth")&&(i[2]=i[3]=i[4]=null),n.covered.includes("eyes")&&(i[1]=null),n.covered.includes("brows")&&(i[0]=i[5]=null);let a=n.hands.filter(o=>[0,4,5,17,20].every(l=>o[l].slice(0,2).every(c=>c>.015&&c<.985)));if(a.length===1){let o=a[0].map(s),l=r(o[5],o[17]);l>.025&&(i[6]=r(o[4],o[20])/l)}return i.map(o=>Rh(o)?Ph(o):null)}var us=n=>[...n].sort((e,t)=>e-t)[n.length>>1],Dh=[["Brow dip","Brow lift"],["Eyes narrow","Eyes widen"],["Mouth closes","Mouth opens"],["Corners lower","Corners lift"],["Lips narrow","Lips widen"],["Brows even out","Uneven brows"]],Ur=[.03,.024,.055,.026,.045,.028],Ot=class{constructor(){this.reset(),this.last=[]}reset(){this.channel=Ur.map(()=>({buf:[],event:null}))}add(e,t){let i=[];if(!e.mesh||e.people!==1||e.covered?.length||!Number.isFinite(e.face?.turn)||Math.abs(e.face.turn)>.38)return this.reset(),i;for(let[s,r]of this.channel.entries()){let a=e.raw[s],o=r.buf,l=o.at(-1);if(!Number.isFinite(a)||l&&(t<=l.t||t-l.t>.15||l.segment!==e.segment||Math.abs(l.turn-e.face.turn)>.07)){r.buf=[],r.event=null;continue}for(;o.length&&o[0].t<t-.5;)o.shift();let c={v:a,t,turn:e.face.turn,segment:e.segment};if(!r.event&&o.length>=4&&t-o[0].t>=.23){let u=us(o.map(p=>p.v)),d=us(o.map(p=>Math.abs(p.v-u))),f=Math.max(Ur[s],4*d);Math.abs(a-u)>=f&&(r.event={start:t,turn:us(o.map(p=>p.turn)),base:u,limit:f,sign:Math.sign(a-u),peak:c,n:0})}let h=r.event;if(h){let u=t-h.start,d=(a-h.base)*h.sign;if(u>.5||Math.abs(e.face.turn-h.turn)>.095||d<-.5*h.limit)r.event=null,r.buf=[];else if(d>.54*h.limit)h.n++,d>Math.abs(h.peak.v-h.base)&&(h.peak=c);else{if(h.n>=3&&u>=.08&&Math.abs(d)<=.5*h.limit&&(this.last[s]??-2)<h.start){let f=s===1&&h.sign<0&&h.peak.v<.045?"Lids narrow":Dh[s][+(h.sign>0)];i.push({label:f,start:h.start,peak:h.peak.t,end:t,duration:+u.toFixed(3),segment:e.segment,samples:h.n,baseline:h.base,extreme:h.peak.v,channel:s,unit:"outer eye spans",caution:s===1?"Check blink and glasses":s>=2&&s<=4?"Check articulation":"Check head motion"}),this.last[s]=t}r.event=null,r.buf=[]}}r.buf.push(c)}return i}};var fe=(n,e,t=1)=>Math.hypot((n[0]-e[0])*t,n[1]-e[1]),Nh=n=>[0,1].map(e=>[0,5,9,13,17].reduce((t,i)=>t+n[i][e]/5,0)),Uh=n=>n?.length===21&&n.every(e=>e?.slice(0,2).every(Number.isFinite)),Fh=(n,e)=>Math.max(.001,fe(n[0],n[9],e),fe(n[5],n[17],e));function kh(n,e){let t=[];for(let[i,s]of n.hands.entries()){if(!Uh(s)||n.people>=2)continue;let r=n.sides?.[i],a=Fh(s,e),o=r?.score>=.88?r.label:null,l={h:s,side:r,tag:o,s:a,p:Nh(s)},c=t.findIndex(h=>h.h.reduce((u,d,f)=>u+fe(d,s[f],e),0)/21<.2*Math.max(fe(s[0],s[9],e),fe(h.h[0],h.h[9],e)));if(c<0)t.push(l);else{let h=t[c];((r?.score??0)-(h.side?.score??0)||fe(s[0],s[9],e)-fe(h.h[0],h.h[9],e)||s[0][0]-h.h[0][0])>0&&(t[c]=l)}}return t.length>1&&t[0].tag===t[1].tag&&t.forEach(i=>i.tag=null),t.slice(0,2).sort((i,s)=>i.p[0]-s.p[0])}function Oh(n,e,t){let i=[];function s(r,a,o,l){if(r===e.length){i.push({pairs:o,cost:l});return}s(r+1,a,[...o,null],l+1.24);for(let c of n){if(a.includes(c))continue;let h=e[r],u=(c.s+h.s)/2;if(c.s/h.s<.48||c.s/h.s>2.1)continue;let d=fe(c.p,h.p,t)/u,f=[0,5,9,13,17].reduce((m,y)=>m+fe(c.h[y],h.h[y],t),0)/(5*u),p=d*.42+f*.58+(c.tag&&h.tag&&c.tag!==h.tag?.14:0);p<1.2&&s(r+1,[...a,c],[...o,c],l+p)}}return s(0,[],[],0),i.sort((r,a)=>r.cost-a.cost),i[0].pairs.map((r,a)=>i.some(o=>o.cost-i[0].cost<.075&&o.pairs[a]!==r)?null:r)}var ds=class{constructor(e=.3){this.previous=[],this.id=0,this.t=-1/0,this.maxGap=e}add(e,t){let i=e.t;(i<=this.t||i-this.t>this.maxGap||e.segment!==this.shot)&&(this.previous=[]);let s=kh(e,t),r=Oh(this.previous,s,t);for(let[a,o]of s.entries()){let l=r[a];o.id=l?.id??++this.id,o.start=l?.start??i,o.n=(l?.n??0)+1,o.run=o.tag?l?.tag===o.tag?l.run+1:1:0,o.label=o.run>=3?o.tag:null,o.trail=[...l?.trail??[],{p:o.p,t:i}].filter(c=>c.t>=i-.85)}return this.previous=s,this.t=i,this.shot=e.segment,s.filter(a=>a.n>=3&&i-a.start>=.059).sort((a,o)=>a.id-o.id)}},fs=n=>n&&n[0]>.012&&n[0]<.988&&n[1]>.012&&n[1]<.988,gt=n=>Number.isFinite(n)?+n.toFixed(3):null;function Bh(n,e){let t=n.pose;if(!t||n.people!==1||![11,12,13,14,15,16,23,24].every(h=>fs(t[h])))return null;let[i,s,r,a]=[13,15,14,16].map(h=>t[h]),o=(h,u,d)=>(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0]),l=fe(t[11],t[12],e);if(l<.075)return null;let c=[(t[11][0]+t[12][0])/2,(t[11][1]+t[12][1])/2+.25*l];return o(i,s,r)*o(i,s,a)<0&&o(r,a,i)*o(r,a,s)<0?"Forearms overlap":Math.max(fe(s,c,e),fe(a,c,e))<.38*l?"Wrists near chest":"Arms apart"}function Fr(n,e,t,i,s){let r=n.h,a=(g,x)=>fe(r[g],r[x],e),o=a(5,17),l=a(0,9),c=r.every(fs),h=s===1080?720/1080:1;if(!(c&&o>.024*h&&l>.028*h&&o/l>.33&&o/l<1.55))return{id:n.id,side:n.label,complete:c,label:null,issue:c?"Turn palm forward":"Near edge"};let d=[8,12,16,20].map(g=>a(g,g-3)>.88*(a(g,g-1)+a(g-1,g-2)+a(g-2,g-3))&&a(g,0)>a(g-2,0)*1.16&&a(g,g-3)>l*(g===20?.48:.55)),f=d.map(Number).join(""),p={1e3:"Index point",1100:"Two fingers",1110:"Three fingers",1111:"Open hand"}[f]||(f==="0000"&&[8,12,16,20].every(g=>a(0,g)<l*1.12)?"Curled fingers":"Hand raised"),m=n.trail,y=m.length>=2?fe(m.at(-1).p,m.at(-2).p,e)/(m.at(-1).t-m.at(-2).t):null;return{id:n.id,side:n.label,label:p,complete:c,opening:gt(a(4,20)/o),fingers:d,heightPx:gt((Math.max(...r.map(g=>g[1]))-Math.min(...r.map(g=>g[1])))*t),gapPx:f==="1100"?gt(a(8,12)*t):null,speed:gt(y/e),reach:i?gt(fe(n.p,i.nose,e)/i.width):null}}function zh(n){return n.covered.length?"Keep the gesture beside your face":n.issue==="Near edge"?"Step back to include your fingertips":n.issue?n.issue:n.arms==="Forearms overlap"?"Compare crossed and open forearms":n.arms==="Wrists near chest"?"Try one beat farther from your chest":n.n?n.span!=null?n.span<1?"Frame the idea one face width apart":n.span<2?"Try a two-width frame":"Hold this wide frame through the word":n.gapPx!=null?n.readable?"Hold this spacing through the word":"Open the V a little wider":n.label==="Index point"?"Keep the index still for one beat":n.label==="Curled fingers"?"Compare this with an open hand":n.sweep!=null?n.sweep<.5?"Try half a face width":n.sweep<1?"Stretch to one face width":n.sweep<2?"Try a two-width sweep":"Hold the endpoint for one beat":"Keep the full gesture in view":"Lift one hand into view"}var Bt=class{constructor({maxGap:e=.3,countInitialShapes:t=!1}={}){this.tracks=new ds(e),this.path=[],this.countInitialShapes=t}add(e,t,i=112){let s=this.tracks.add(e,t),r=(D,G)=>fe(D,G,t),a=e.mesh&&e.face&&Math.abs(e.face.turn)<.45&&[234,454].every(D=>fs(e.mesh[D]))?r(e.mesh[234],e.mesh[454]):0,o=a>.07?{width:a,nose:e.face.nose}:null,l=s.map(D=>Fr(D,t,i,o,e.detailHeight)),[c,h]=s,u=s.length,d=l.find(D=>D.issue)?.issue??null,f=u===2&&!d,p=f?r(c.p,h.p):null,m=f&&o&&p>.1*a?gt(p/a):null,y=u===1&&!d?l[0]:null,g=y?.label??null,x=null;if(f&&(g=p<.9*Math.max(c.s,h.s)?"Hands together":m!=null&&m>1&&l.every(G=>G.label==="Open hand")?"Open frame":"Two hands"),e.stageArms?.low&&g?g="Hands lowered":g==="Open frame"&&e.stageArms?.span!=null&&e.stageArms.span<1.1&&(g="Two hands"),(!y||!o||this.path.at(-1)?.id!==c?.id)&&(this.path=[]),y&&o){this.path.push({p:c.p,id:c.id,t:e.t,fw:a}),this.path=this.path.filter(G=>G.t>=e.t-.85);let D=this.path.map(G=>G.fw).sort((G,L)=>G-L);D.length>=3&&e.t-this.path[0].t>=.2&&D.at(-1)/D[0]<1.24&&(x=gt(Math.max(...this.path.flatMap(G=>this.path.map(L=>r(G.p,L.p))))/D[D.length>>1]))}let w=g?s.map(D=>D.id).join("-")+" "+g:null,S=this.match,T=null;if(this.countInitialShapes){let D=this.tracks.previous.length===1?this.tracks.previous[0]:null,G=D?Fr(D,t,i,o,e.detailHeight):null;if(G?.label){let L=D.id+" "+G.label;this.pending=this.pending?.key===L?{...this.pending,n:this.pending.n+1}:{key:L,n:1,start:e.t},w===L&&(T=this.pending)}else this.pending=null}w?this.match=T??(S?.key===w?{...S,n:S.n+1}:{key:w,n:1,start:e.t}):this.match=null;let M=this.match?.n>=3&&e.t-this.match.start>=.059,E=M?y?.gapPx??null:null;E===null?this.readable=void 0:(this.readable==null||E>9||E<7)&&(this.readable=E>=8);let F={n:u,label:M?g:null,shapeSince:M?this.match.start:null,issue:d,complete:!!u&&!d,hands:l,sweep:x,span:m,refHeight:i,gapPx:E,readable:this.readable??null,opening:y?.opening??null,reach:y?.reach??null,arms:e.stageArms?.low?"Hands lowered":Bh(e,t),covered:[...e.covered??[]]};return e.people>1&&(F.issue="One speaker at a time"),F.advice=zh(F),{seen:s,g:F}}},ln=class{constructor(e=.3){this.rows=[],this.maxGap=e}add(e,t){let i=t.label?t.hands.map(r=>r.id).join("-")+" "+t.label:null;if(this.active&&(i!==this.id||e-this.t>this.maxGap)&&(this.active.end=Math.min(e,this.t+this.maxGap),this.active=null),this.t=e,this.id=i,!i)return;this.active||(this.active={start:Math.max(t.shapeSince,this.rows.at(-1)?.end??0),end:e,label:t.label,side:t.n===1?t.hands[0].side:null,advice:t.advice,maxSweep:null,maxSpan:null,maxOpening:null,maxGapPx:null},this.rows.push(this.active));let s=this.active;s.end=e,s.advice=t.advice,s.last={t:e,opening:t.opening,gapPx:t.gapPx,span:t.span,sweep:t.sweep,reach:t.reach,covered:t.covered,arms:t.arms},t.gapPx!=null&&t.gapPx>(s.maxGapPx??-1)&&(s.peakGapTime=e),t.sweep!=null&&t.sweep>(s.maxSweep??-1)&&(s.peakSweepTime=e);for(let[r,a]of Object.entries({maxSweep:t.sweep,maxSpan:t.span,maxOpening:t.opening,maxGapPx:t.gapPx}))a!=null&&(s[r]=Math.max(s[r]??0,a))}recent(e,t=4){return this.rows.slice(-t).map(i=>{let s=i===this.active?Math.min(e,this.t+this.maxGap):i.end;return{...i,end:s,duration:s-i.start,ongoing:i===this.active&&e-this.t<=this.maxGap}})}};var ae=n=>Number.isFinite(n)?Math.round(n*1e4)/1e4:null;function Vh(n,e=16e3){let t=n.length;if(t<e*.024)return{db:null,hz:null,periodicity:null};let i=0;for(let y of n)i+=y;i/=t;let s=new Float32Array(t),r=0;for(let y=0;y<t;y++){let g=n[y]-i;s[y]=g,r+=g*g}let a=ae(10*Math.log10(Math.max(1e-10,r/t)));if(a<-57)return{db:a,hz:null,periodicity:0};let o=Math.max(2,Math.floor(e/820)),l=Math.min(Math.floor(t*.47),Math.ceil(e/60)),c=new Float32Array(l+2),h=[],u=0;for(let y=o-1;y<=l+1;y++){let g=0,x=0,w=0;for(let T=0;T<t-y;T++){let M=s[T],E=s[T+y];g+=M*E,x+=M*M,w+=E*E}let S=g/Math.sqrt(x*w+1e-15);c[y]=S,y>o&&c[y-1]>c[y-2]&&c[y-1]>=S&&c[y-1]>.62&&(h.push(y-1),u=Math.max(u,c[y-1]))}let d=h.find(y=>c[y]>=u*.98);if(!d)return{db:a,hz:null,periodicity:ae(u)};let f=c[d-1]-2*c[d]+c[d+1],p=d+(f?(c[d-1]-c[d+1])/(2*f):0),m=e/p;return{db:a,hz:m>=70&&m<=425?ae(m):null,periodicity:ae(u)}}var ps=class{constructor(){this.reset()}reset(){this.points=[],this.first=null,this.last=-1,this.high=null,this.floor=-80}add(e){let{t,db:i,hz:s}=e;if(this.first==null&&(this.first=t),this.high&&this.high.db-i>=3){let r=this.high;r.t-this.last>=.15&&r.db-this.floor>=4&&r.hz&&r.db>=-47&&(this.last=r.t,r.beat=!0,this.points.push(r.t)),this.high=null,this.floor=i}for(this.floor=Math.min(i,this.floor),s&&i>=-47&&(!this.high||this.high.db<i)&&(this.high=e),this.high&&t-this.high.t>.4&&(this.high=null,this.floor=i);this.points.length&&this.points[0]<t-3;)this.points.shift();return t-this.first>=2.96&&this.points.length?ae(this.points.length/3):null}},ms=["Unmarked","Deliberate","Hesitation","Breath"],kr=n=>[...n].sort((e,t)=>e-t)[n.length>>1];function Hh(n,e){let t=n.filter(a=>a.hz&&a.t<e&&a.t>=e-.47);if(t.length<4||t.at(-1).t-t[0].t<.14||t.at(-1).t<e-.19)return null;let i=kr(t.slice(0,2).map(a=>a.hz)),s=kr(t.slice(-2).map(a=>a.hz)),r=12*Math.log2(s/i);return Math.abs(r)>8?null:ae(r)}var cn=class{constructor(e=!0){this.on=e,this.coverage=0,this.samples=[],this.pauses=[],this.pulse=new ps,this.since=null,this.first=null,this.total=0,this.breaks=0,this.resetContext()}resetContext(){this.speaking=!1,this.gap=null,this.resume=null,this.peak=-58,this.pulse.reset()}feed(e,t){if(!this.on||!Number.isFinite(e)||e<0||t.length!==640)return;if(e=ae(e),this.end!=null&&e<this.end-.001){this.resetContext();return}this.end!=null&&e>this.end+.005&&(this.resetContext(),this.breaks++);let i={t:e,...Vh(t)};this.end=ae(e+.04),this.coverage=ae(this.coverage+.04),this.peak=Math.max(i.db,this.peak-.1);let s=Math.min(-32,Math.max(-54,this.peak-22));i.quiet=i.db<s,i.threshold=ae(s),i.quiet&&(i.hz=null);let r=i.hz!=null;if(!i.quiet&&this.gap!==null&&e-this.gap<.3&&(this.gap=null,this.resume=null),i.quiet)this.speaking&&this.gap===null&&(this.gap=e),this.resume&&this.gap!==null&&e-this.resume.t>.075&&(this.gap=e),this.resume=null;else if((!this.speaking||this.gap!==null)&&(this.resume||(this.resume={t:e,n:0}),e-this.resume.t>.24&&!r&&(this.resume=null,this.gap=null,this.speaking=!1),r&&(e-this.resume.t>.28&&(this.resume={t:e,n:0}),++this.resume.n>=2))){let a=this.resume.t;if(this.gap!==null&&a-this.gap>=.3-1e-7){let o=this.samples.slice(-64),l=Hh(o,this.gap),c=l==null?"Check phrase":l<=-1.8?"Falling pitch":l>=1.8?"Rising pitch":"Level pitch",h=ae(a-this.gap),u={id:this.pauses.length+1,start:this.gap,end:a,duration:h,pitchShift:l,cue:c,tag:"Unmarked"};this.pauses.push(u),this.total=ae(this.total+h)}this.speaking=!0,this.first??=a,this.since=a,this.gap=null,this.resume=null}return r&&this.speaking&&this.gap===null&&(this.lastVoiced=ae(e+.04)),i.gap=this.gap===null?0:ae((this.resume?.t??this.end)-this.gap),i.rate=this.pulse.add(i),this.samples.push(i),i}tag(e,t){if(!ms.includes(t)||!Number.isSafeInteger(e))return!1;let i=this.pauses.find(s=>s.id===e);return i?(i.tag=t,!0):!1}summary(e){let t=this.on&&e-this.end<.16?this.samples.at(-1)??null:null,i=this.pauses,s=!!this.coverage,r=s?ae(Math.min(e,this.coverage)):0;return{on:this.on,current:t,count:s?i.length:null,total:s?this.total:null,percent:s&&r>0?ae(this.total*100/r):null,coverage:r,missing:this.on?ae(Math.max(0,e-r)):null,first:this.first,lastVoiced:this.lastVoiced??null,latest:i.at(-1)??null,ongoing:t?.gap>=.3?t.gap:null,phraseSec:this.speaking&&t&&this.gap===null?ae(this.end-this.since):null}}export(e){let{current:t,latest:i,...s}=this.summary(e);return{...s,breaks:this.breaks,pauses:this.pauses.map(r=>({...r})),samples:this.samples.map(r=>({...r}))}}};var V1=new Map([["one first 1 1st 一 第一 第1",1],["two second 2 2nd 二 两 兩 第二 第2",2]].flatMap(([n,e])=>n.split(" ").map(t=>[t,e])));var gs=.3;var Or=n=>({...n,duration:n.end-n.start}),oi=class{constructor(e=.12){this.dwell=e,this.at=-1/0,this.runs=[],this.totals=new Map,this.latest=null}append(e,t,i,s){if(!(i>t))return;let r=this.runs.at(-1);r&&r.label===e&&r.shot===s?r.end=i:this.runs.push({label:e,start:t,end:i,shot:s}),e&&this.totals.set(e,(this.totals.get(e)||0)+i-t)}add(e,t,i=0){if(!(e>this.at&&Number.isFinite(e)&&e>=0))return!1;let s=this.latest;if(!s)this.append(null,0,e,i);else{let o=Math.min(e,s.t+gs);this.advance(o,(...l)=>this.append(...l)),s.change&&o-s.t>.15&&(this.proposal=null),this.append(null,o,e,s.shot)}!t||!s?.label||s.shot!==i||e-s.t>gs||s.label===t?this.proposal=null:this.proposal?.label!==t?this.proposal={label:t,t:e,n:1}:this.proposal.n++;let r=this.proposal&&e-this.proposal.t<this.dwell?s.label:t;r===t&&(this.proposal=null);let a=this.proposal?.n>=2?{label:t,t:this.proposal.t+this.dwell}:null;return this.latest={label:r,t:e,shot:i,change:a},this.at=e,!0}advance(e,t){let{t:i,label:s,shot:r,change:a}=this.latest,o=a&&e-i>.15?Math.min(a.t,e):e;t(s,i,o,r),a&&e>o&&t(null,o,e,r)}snapshot(e,t=5){e=Math.max(this.at,e,0);let i=this.runs.slice(-t).map(c=>({...c})),s=new Map(this.totals),r=(c,h,u,d)=>{let f=i.at(-1);f&&f.label===c&&f.shot===d?f.end=u:i.push({label:c,start:h,end:u,shot:d}),c&&u>h&&s.set(c,(s.get(c)||0)+u-h)};if(this.latest){let{t:c,label:h,shot:u}=this.latest,d=Math.min(e,c+gs);this.advance(d,r),d<e&&r(null,d,e,u)}else e>0&&r(null,0,e,0);let a=[...s.values()].reduce((c,h)=>c+h,0),o=Array.from(s,([c,h])=>({label:c,seconds:h,percent:a?h/a*100:null})).sort((c,h)=>h.seconds-c.seconds),l=i.slice(-t).map(Or);return{elapsed:e,tracked:a,missing:Math.max(0,e-a),share:o,recent:l,current:l.at(-1)??null}}export(e){let t=Math.max(0,e),{recent:i}=this.snapshot(t,1/0),s=i.filter(l=>l.start<t&&l.duration>0).map(l=>Or({...l,end:Math.min(t,l.end)})),r=new Map;for(let l of s)l.label&&r.set(l.label,(r.get(l.label)??0)+l.duration);let a=[...r.values()].reduce((l,c)=>l+c,0),o=Array.from(r,([l,c])=>({label:l,seconds:c,percent:100*c/a})).sort((l,c)=>c.seconds-l.seconds);return{elapsed:t,tracked:a,missing:Math.max(0,t-a),share:o,intervals:s}}};var Gh=n=>{if(!n)return null;let{v:e}=n;return e.close>.7?"Eyes closed":e.wink>.64?"Wink":e.smile>.54&&e.lift>.62&&e.part>.62?"Delight":e.smile>.64&&e.open>.62?"Open smile":e.smile>.56&&e.narrow>.52?"Smile & squint":e.smile>.6&&e.sideways>.59?"Wry smile":e.smile>.46?"Smile":e.lift>.53&&e.wide>.54&&e.part>.53?"Surprise":e.knit>.62&&e.tight>.54&&e.narrow>.43?"Firm expression":e.knit>.58?"Brows knit":e.lift>.65?"Brows up":e.round>.72?"Rounded lips":e.press>.57&&e.shut>.68?"Lips pressed":e.open>.63?"Mouth open":e.narrow>.69?"Eyes narrow":e.wide>.58?"Eyes wide":e.part>.61?"Parted lips":"Neutral"};var hn=(n,e,t)=>[n.x/e,n.y/t,n.z/e],Wh=n=>({n:n.n,label:n.label,hands:n.hands.map(e=>({label:e.label,opening:e.opening,reach:e.reach,gapPx:e.gapPx})),span:n.span,sweep:n.sweep,issue:n.issue,arms:n.arms});function Xh(n,e,t,i){let{w:s,h:r}=e,a=n.mesh,o=s/r,l=R=>R.map(U=>hn(U,s,r)),c=n.hands.map(R=>l(R.points));if(n.profile){let R=br(n,t?.model,e),U={people:1,t:n.t,segment:n.segment,mesh:null,raw:Array(7).fill(null),hands:e.overflow?[]:c,covered:R.covered?["face"]:[],face:null,sides:n.hands.map(X=>X.side),detailHeight:r>=900?1080:720};n.pose&&(U.pose=n.pose.map(X=>X.v>=.55?hn(X,s,r):null));let I=X=>[de(X.x/s,4),de(X.y/r,4)],z={lip:null,eye:null,alar:null,cheekA:null,cheekB:null,ears:null,profile:{direction:R.dir>0?"right":"left",range:R.range,shape:R.anchorSource,score:R.confidence,eyeNoseMouth:R.measured.length?n.profile.anchors.map(I):null,outline:R.contour.length?n.profile.contour.map(I):[]}};return{f:U,model:R,blend:null,actions:null,faceDetail:z}}let h=Object.fromEntries(Object.entries(n.blend).map(([R,U])=>[R,t?.blend&&n.t-t.t<.27?U*.68+(t.blend[R]??U)*.32:U])),u={people:1,segment:n.segment,t:n.t,mesh:l(a),blend:h,face:{nose:hn(a[1],s,r),turn:0},detailHeight:r>=900?1080:720,hands:i,sides:n.hands.map(R=>R.side),motionOnly:!0},d=n.pose;d&&(u.pose=d.map(R=>R.v>=.55?hn(R,s,r):null),u.earConfidence=[d[7].v,d[8].v]),ai(u,o);let f=_r({...n,covered:u.covered},t?.model,e);if(!f)return null;u.face.turn=Math.sin(f.yaw*Math.PI/180),u.raw=ai(u,o);let p=!f.cropped&&!f.weak,m=p&&!f.small&&!u.covered.includes("mouth")&&Math.abs(f.yaw)<54&&Math.abs(f.pitch)<36,y=je(a[33],a[263]),g=y>0?y:null,x=p&&!f.small&&Math.abs(f.yaw)<29&&Math.abs(f.pitch)<32,w=x?hs(u,o):{},S=m&&g?de(100*je(a[13],a[14])/g,1):null,T=f.yaw>=0?[159,145,33,133]:[386,374,263,362],[M,E,F,D]=T,G=p&&!f.small&&!u.covered.includes("eyes")&&Math.abs(f.yaw)<62&&Math.abs(f.pitch)<35&&je(a[F],a[D])>=7?de(100*je(a[M],a[E])/je(a[F],a[D]),1):null,L={lip:S,eye:G,alar:w.alar??null,cheekA:w.left??null,cheekB:w.right??null,ears:w.earTilt??null},P=x?os(u):null;return x||u.raw.fill(null),u.hands=e.overflow?[]:c,{f:u,model:f,blend:h,actions:P,faceDetail:L}}var vs=class{constructor(e){this.id=e,this.history=new oi(.14),this.last=null,this.log=new ln(.46),this.gestures=new Bt({maxGap:.46,countInitialShapes:!0}),this.brief=new Ot,this.events=[],this.rows=[],this.n=0}missing(e){this.at===e||!this.last||this.gap||(this.history.add(e,null,this.segment),this.log.add(e,{label:null}),this.gestures=new Bt({maxGap:.46,countInitialShapes:!0}),this.brief=new Ot,this.gap=!0,this.last.model=null,this.last.blend=null,this.last.seen=[],this.last.g=null)}add(e,t,i){let s=e.t,r=Xh(e,t,this.last,i);if(!r)return this.missing(s);let{f:a,model:o,actions:l,faceDetail:c}=r,h=!l&&Math.abs(o.yaw)>=26&&Math.abs(o.yaw)<55,u=c.eye!=null&&c.eye<10?"Near eye closed":c.lip!=null&&c.lip>=15?"Mouth open":c.lip!=null&&c.lip>=6?"Parted lips":null,d=Gh(l)??(h&&!o.covered?u:null),{seen:f,g:p}=this.gestures.add(a,t.w/t.h);(o.coarse||Math.abs(o.yaw)>29||o.cropped||o.small)&&(p.reach=p.span=p.sweep=null,p.hands.forEach(g=>g.reach=null),p.label==="Open frame"&&(p.label="Two hands"),p.n&&!p.issue&&!p.covered.length&&(p.advice="Keep the full gesture in view")),this.log.add(s,p),this.history.add(s,d,a.segment),this.events.push(...this.brief.add(a,s)),this.at=s,this.segment=a.segment,this.n++,this.first??=s;let m={t:de(s,3),x:de(e.x/t.w,4),y:de(e.y/t.h,4),px:o.scale,yaw:o.yaw,pitch:o.pitch,roll:o.roll,view:o.reason,method:e.method,reducedVisibility:o.hidden.filter(Boolean).length,frontReference:!!o.template,label:d,signals:l?.v??null,regions:c,hand:Wh(p)};this.rows.push(m);let y={hands:ws(e,t,o),face:Ts(r.blend,l,o)};!p.n&&y.hands&&(p.wrists=!0,p.advice="Show your fingers to track hand shapes"),this.last={t:s,model:o,seen:f,g:p,actions:l,faceDetail:c,cues:y,blend:r.blend,label:d,row:m,x:e.x/t.w,y:e.y/t.h,method:e.method,box:[e.w/t.w,e.h/t.h]},this.gap=!1,this.rows.length>7200&&(this.rows.splice(0,1200),this.trimmed=!0)}state(e,t){let i=!!this.last&&!this.gap&&e-this.at<=.36&&e>=this.at-.035,s=i?this.last:null,r=this.history.snapshot(e,5);return{id:this.id,history:r,visible:i,...s??{},label:i?r.current?.label??null:null,goal:ls(s?.actions,t),moves:this.log.recent(e,4),events:this.events.slice(-4),recent:this.rows.slice(-114).filter(a=>a.t>=e-6.2&&a.t<=e+.01)}}export(e){return{track:this.id,first:this.first,last:this.at,samples:this.n,summary:this.history.export(e),gestures:this.log.recent(e,1/0),brief:this.events,seriesTrimmed:!!this.trimmed,series:this.rows}}},un=class{constructor(e=!1,t=0){this.origin=t,this.active=new Map,this.archive=[],this.voice=new cn(e),this.voicePauses=0,this.frames=0,this.ambiguous=0,this.detected=0,this.latency=[],this.at=-1,this.selected=null,this.blocked=0,this.live=[],this.peak=0}add(e){if(e.time<=this.at)return;this.at=e.time,this.frames++;let{time:t,w:i,h:s}=e;this.size=[i,s],this.latency.push(e.ms),this.latency.length>24&&this.latency.shift(),this.ambiguous+=e.unassigned,this.blocked=e.unassigned,this.over=e.overflow;let r=[...e.occluders,...e.people.flatMap(o=>o.hands.map(l=>l.points))].map(o=>o.map(l=>hn(l,i,s))),a=new Set(e.people.map(o=>o.id));for(let[o,l]of this.active)a.has(o)||l.missing(t),(t-l.at>1.1||e.cut&&!a.has(o))&&(this.archive.push(l.export(l.at+.001)),this.active.delete(o));this.archive.length>48&&(this.archive.splice(0,8),this.trimmed=!0),this.live=[];for(let o of e.people){if(!e.cut&&o.n<2&&!this.active.has(o.id)&&this.active.size>0)continue;let l=this.active.get(o.id)??new vs(o.id);l.add(o,e,r),l.at===t&&(this.active.set(o.id,l),this.live.push(o.id))}this.live.length&&this.detected++,this.peak=Math.max(this.peak,this.live.length),(!this.active.has(this.selected)||this.live.length&&t-this.active.get(this.selected)?.at>.35)&&(this.selected=this.live.slice().sort((o,l)=>this.active.get(o).last.x-this.active.get(l).last.x)[0]??null)}sound(e,t){this.voice.feed(e,t)&&this.voice.samples.length>22500&&(this.voice.samples.splice(0,1500),this.voiceTrim=!0)}state(e,t){let i=this.latency.length?this.latency.reduce((h,u)=>h+u,0)/this.latency.length:0,s=e-this.at,r=te(i*.0028+.105,.36,.88),a=this.at>=0&&s<=r?this.at:e,o=Array.from(this.active.values()).map(h=>h.state(a,t)),l=o.find(h=>h.id===this.selected),c=o.filter(h=>h.visible).sort((h,u)=>h.x-u.x);return{t:e,sampleTime:a,origin:this.origin,size:this.size??[16,9],shown:c,selected:l,peak:this.peak,count:c.length,ambiguous:this.blocked,over:this.over,frames:this.frames,ms:Math.round(i),voice:this.voice.summary(e),audio:this.voice.samples.slice(-159),pauses:this.voice.pauses.slice(-6),practice:t}}report(e){return{format:"SpeakKai / Speaker Lens 1",sourceStart:this.origin,seconds:de(e,3),frameSize:this.size,note:"Per-shot tracks use position only. Time in seconds from sourceStart. Angles in degrees, estimated from a single camera, unmirrored. No identification. Missing = unknown. Expression labels describe visible patterns only. Profile ranges are approximate magnitudes with direction in the original picture. Profile outlines and eye/nose/mouth are normalized image coordinates. A projected reference provides context only. The voice track is shared. Pace = detected vocal peaks/s. Units: lip, alar and cheeks = % of eye span. Near eye = % of lid width. Ear line = degrees. Opening = palm widths, sweep/span/reach = face widths, tip gap = pixels in 112px tall picture.",frames:this.frames,framesWithFaces:this.detected,peakTracks:this.peak,uncertainHandObservations:this.ambiguous,tracksTrimmed:!!this.trimmed,speakers:[...this.archive,...Array.from(this.active.values()).map(t=>t.export(e))],sound:{...this.voice.export(e),seriesTrimmed:!!this.voiceTrim}}}};var v=n=>document.getElementById(n),ee=(n,e,t)=>{let i=document.createElement(n);return i.textContent=e,t.append(i),i},qh=(n,e)=>{v(n).querySelector("span").textContent=_(e)},Br=(n,e)=>n.setAttribute("aria-pressed",String(!!e)),li=class{constructor(e){this.app=e,this.angle={x:45,y:0,follow:!1},this.bind();let t;try{t=localStorage.getItem("speakkai.geo.lang")}catch{}this.changeLanguage(t==="zh"?"zh":"en")}bind(){v("help").onclick=()=>v("info").showModal();for(let s of document.querySelectorAll("[data-close]"))s.onclick=()=>s.closest("dialog").close();v("cn").onclick=()=>this.changeLanguage("zh",!0),v("en").onclick=()=>this.changeLanguage("en",!0);for(let s of document.querySelectorAll("#views button"))s.onclick=()=>this.view(s.dataset.view);let e=v("mesh"),t=null;e.onpointerdown=s=>{e.setPointerCapture(s.pointerId),t=[s.clientX,s.clientY]},e.onpointermove=s=>{if(!t||!e.hasPointerCapture(s.pointerId))return;let[r,a]=t;t=[s.clientX,s.clientY],this.rotate((t[0]-r)*.58,(t[1]-a)*.58)},e.onlostpointercapture=()=>{t=null},e.onkeydown=s=>{let r={ArrowLeft:[-7,0],ArrowRight:[7,0],ArrowUp:[0,-7],ArrowDown:[0,7],Home:[0,0]}[s.key];r&&(s.preventDefault(),s.key==="Home"?this.view("0"):this.rotate(...r))},v("details").ontoggle=()=>{this.lastLog=null,this.app.repaint()},v("target").onchange=()=>{this.app.coach.clear(),this.app.repaint()},v("mirror").onchange=()=>{this.peopleKey=null,this.app.repaint()};let i;if(window.addEventListener("resize",()=>{cancelAnimationFrame(i),i=requestAnimationFrame(()=>{this.meshKey=null,this.plotsKey=null,this.voiceKey=null,this.app.repaint()})}),window.IntersectionObserver){this.outOfView=new Set;let s=new IntersectionObserver(r=>{for(let a of r)a.isIntersecting?this.outOfView.delete(a.target.id):this.outOfView.add(a.target.id);this.meshKey=this.plotsKey=this.voiceKey=null,this.app.repaint()},{rootMargin:"120px 0px"});for(let r of["mesh","expression","gesture","voice"])s.observe(v(r))}}view(e){this.angle={x:e==="live"?0:+e,y:0,follow:e==="live"},this.app.repaint()}rotate(e,t){let i=this.angle;if(i.follow){let s=this.app.state().selected?.model;i.x=(s?.yaw??(s?.coarse?s.dir*(s.range[0]+s.range[1])*.5:0))*(v("mirror").checked?-1:1),i.y=-(s?.pitch??0),i.follow=!1}i.x=te(i.x+e,-108,108),i.y=te(i.y+t,-53,53),this.app.repaint()}changeLanguage(e,t=!1){if(As(e),this.app.coach.translate(),t)try{localStorage.setItem("speakkai.geo.lang",e)}catch{}let i=v("target").value;v("target").replaceChildren(new Option(_("Free practice"),""),...Object.keys(en).map(s=>new Option(_(s),s))),v("target").value=i,v("guide").replaceChildren();for(let[s,r]of Cs())ee("h3",s,v("guide")),ee("p",r,v("guide"));v("help").setAttribute("aria-label",_("Help")),this.peopleKey=null,this.lastLog=null,this.meshKey=null,this.plotsKey=null,this.voiceKey=null,this.update(),this.app.ui&&this.app.repaint()}update(){let e=this.app,t=!!e.kind,i=e.kind==="camera",s=e.kind==="file",r=e.busy,a=!!navigator.mediaDevices?.getUserMedia,o=!!e.recording||e.finalizing||!!e.cancelRender||e.arming,l=(u,d,f=!1)=>{v(u).hidden=!d,v(u).disabled=!!f};l("start",!t&&a,r||o||e.testing),v("localOnly").hidden=t||a,l("load",!t,r||o||e.testing),l("endSource",t||r,e.finalizing),v("endSource").textContent=_(r?"Cancel":i?"Camera off":"Close video"),v("micLabel").hidden=s||!a,v("mic").disabled=t||r;for(let u of["multi","reach"])v(u).disabled=t||r;v("intro").hidden=t,v("player").hidden=!s||r,v("micLabel").title=_("Enable the microphone before starting."),v("seek").title=_("Seek to start a new take"),v("seek").disabled=o||r,v("play").disabled=o||r,v("listen").disabled=!e.hasFileAudio||r,v("listen").setAttribute("aria-pressed",String(!!e.audible)),v("play").textContent=_(e.done?"Replay":e.running?"Pause":"Play"),v("listen").textContent=_(e.hasFileAudio?e.audible?"Sound on":"Sound off":"No audio track"),v("limit").disabled=o||r,v("restart").disabled=!t||o||r,v("pause").disabled=!t||o||r||e.done,v("format").disabled=o,v("rec").disabled=!t||!e.canRecord&&!(s&&e.offline)||e.finalizing||r||!!e.cancelRender||!!e.arming,v("rec").classList.toggle("active",!!e.recording),v("rec").title=_(!e.canRecord&&!(s&&e.offline)?"Recording is unavailable in this browser.":"Record"),qh("rec",e.recording?"Stop recording":"Record"),v("recBadge").hidden=!e.recording,v("name").textContent=_(r?"Starting":e.done?"Finished":e.running?i?"Live":"Video":t?"Paused":"Studio"),v("led").className="led"+(e.recording?" rec":e.running?" active":""),v("notice").hidden=!e.message,v("notice").className="notice"+(e.error?" error":""),v("notice").textContent=_(e.message),v("tested").textContent=_(e.tested),v("verify").disabled=!!(t||r||e.testing);let c=!!e.cancelRender;v("render").hidden=!(c||e.retryTake||e.original),v("progress").setAttribute("aria-valuetext",(e.percent??0)+"%"),v("retry").hidden=c||!e.retryTake,v("retry").disabled=r||e.arming||e.finalizing||!!e.recording,v("cancel").hidden=v("progress").hidden=!c,v("renderLabel").textContent=c?_("Export")+"  "+(e.retryTake?.width===3840?"4K":"1080p")+"  ·  "+(e.percent??0)+"%":e.retryTake?_("Retry export"):e.lastMovie?_("Export complete"):"",v("saveSource").hidden=!e.original;let h=e.lastMovie;v("saveMovie").hidden=v("review").hidden=!h,h&&(v("saveMovie").textContent=_("Download")+" "+h.ext.toUpperCase(),v("movieText").textContent=h.w+" × "+h.h+"  ·  "+se(h.elapsed,2)+" s  ·  "+_(h.audio?"Audio included":"Recorded without sound"))}draw(e){let t=this.app,i=e.selected,s=i?.model,r=t.kind||t.done?s:dt,a=v("mirror").checked,o=r===dt,l=t.top,c=this.angle;v("video").classList.toggle("flip",a),v("still").classList.toggle("flip",a);let h=Number.isFinite(t.limit)?Math.max(0,t.limit-e.t):1/0;v("time").textContent=it(e.t)+(Number.isFinite(h)?" / "+t.limit+"s":""),v("quality").textContent=e.frames&&e.ms?e.size[0]+" × "+e.size[1]+"  ·  "+e.ms+" ms":"",t.recording&&(v("recBadge").textContent="● REC   "+it(e.t,1)),t.kind==="file"&&!t.busy&&Number.isFinite(v("video").duration)&&(v("position").textContent=it(v("video").currentTime,0)+" / "+it(v("video").duration,0),(document.activeElement!==v("seek")||!t.scrub)&&(v("seek").value=v("video").currentTime)),v("log").disabled=!(e.frames||e.voice.coverage),v("snap").disabled=!(t.kind&&e.frames),v("obj").disabled=!s||!l||s.coarse||s.cropped||s.weak||s.covered,v("origin").textContent=o?_("Reference"):s?_(s.reason)+(s.template?"  ✓":""):_("No track"),v("origin").title=_(s?.template?"With front reference":"Hold facing forward first"),v("geometry").textContent=Jn(i,o);for(let S of document.querySelectorAll("#views button"))Br(S,c.follow?S.dataset.view==="live":c.x===Number(S.dataset.view)&&!c.y);let u=o?[[_("Rotation"),pt(c.x)]]:Kn(s).map(([S,T],M)=>[_(S),M===0?Nt(s):pt(T)]),d=u.flat().join();if(d!==this.anglesKey){this.anglesKey=d,v("angles").replaceChildren();for(let[S,T]of u){let M=ee("div","",v("angles"));ee("small",S,M),ee("b",T,M)}}let f=[i?.id,i?.row?.t,s?.segment,a,c.x,c.y,c.follow,o,devicePixelRatio,v("mesh").clientWidth,v("mesh").clientHeight].join();f!==this.meshKey&&!this.outOfView?.has("mesh")&&(this.meshKey=f,Dt(v("mesh"),sn,r,l,c,a)),v("handcount").textContent=i?.g?.n?21*i.g.n+"  ·  "+(i.g.n===1?_("Hand in view"):_("Hands in view")):_("21 points per hand"),v("goal").textContent=jn(e),v("advice").textContent=Qn(e);let p=e.voice.on?e.peak>1?"Shared audio":t.kind==="file"?"File audio":"One voice track":t.kind==="file"?t.hasFileAudio?"Voice analysis off":"No audio track":t.audioTrack()?"Voice analysis off":"Mic off";v("voicestatus").textContent=_(p),v("speech").textContent=e.voice.on?ei(e):_(t.kind==="file"?"Voice analysis off":"Choose microphone before starting");let m=[e.frames,e.sampleTime,i?.id,e.practice,a].join();this.plotsKey!==m&&(this.plotsKey=m,this.outOfView?.has("expression")||Dt(v("expression"),Yn,e),this.outOfView?.has("gesture")||Dt(v("gesture"),$n,e,a));let y=e.voice.on?Math.floor(e.t*25):"off";this.voiceKey!==y&&!this.outOfView?.has("voice")&&(this.voiceKey=y,Dt(v("voice"),Zn,e));let g=a?e.shown.slice().reverse():e.shown;document.querySelector(".tracks").classList.toggle("empty",!t.kind&&!t.done),v("count").textContent=_("Speakers")+"   "+e.count+" / "+(t.group?4:1),v("trackNote").textContent=_(e.over?"Limit reached":e.ambiguous?"Other hands unassigned":e.count>1?"Tap a speaker · shared sound":e.count?"Separate tracks · shared sound":"Looking for faces"),v("trackNote").title=_("Separate tracks · shared sound");let w=g.map(S=>S.id).join(",");if(this.peopleKey!==w){this.peopleKey=w,v("people").replaceChildren();for(let S of g){let T=ee("button","",v("people"));T.className="track",T.style.setProperty("--accent",Lt(S.id)),ee("canvas","",T);let M=ee("span","",T);ee("b","",M),ee("small","",M),ee("canvas","",T),T.onclick=()=>{t.session.selected!==S.id&&t.coach.clear(),t.session.selected=S.id,this.lastLog=null,this.meshKey=null,t.repaint()}}}g.forEach((S,T)=>{let M=v("people").children[T];Br(M,S.id===i?.id),M.querySelector("b").textContent=_("Speaker")+" "+S.id+"   ·   "+Nt(S.model),M.querySelector("small").textContent=_(S.label||S.model.reason)+"   /   "+_(S.g?.label||(S.seen?.length?"Hand in view":S.g?.wrists?"Wrists in view":"No hand in view"));let E=S.row.t+":"+M.clientWidth;if(M.dataset.key!==E){M.dataset.key=E;for(let[F,D]of Array.from(M.querySelectorAll("canvas")).entries())Dt(D,rn,S,l,a,e.size[0]/e.size[1],F===1)}}),v("details").open&&this.details(e)}details(e){let t=[e.selected?.id,Math.round(e.t*4),e.frames].join();if(t===this.lastLog||v("history").contains(document.activeElement))return;this.lastLog=t;let i=e.selected;v("regions").replaceChildren(),ti(i).forEach(([u,d],f)=>{let p=ee("div",_(u),v("regions"));ee("b",d==null?"—":se(d,1)+(f===5?"°":"%"),p)});let s=v("history");s.replaceChildren();let r=u=>{let d=ee("div","",s);return ee("b",_(u),d),d},a=r("Tracked time");for(let u of i?.history?.share??[])ee("p",_(u.label)+"  ·  "+se(u.seconds,2)+" s  ·  "+nn(u.percent),a);i?.history?.share.length||ee("p","—",a);let o=u=>it(u+e.origin,1),l=(u,d,f=!1)=>{let p=r(u);d?.length||ee("p","—",p);for(let m of[...d??[]].reverse()){let y=ee("p",o(m.start)+"   "+_(m.label||m.cue||"Missing")+"  ·  "+se(m.duration,2)+" s",p);if(f){let g=ee("select","",y);g.setAttribute("aria-label",_("Pauses")+" "+o(m.start));for(let x of ms)g.add(new Option(_(x),x));g.value=m.tag,g.onchange=()=>{this.app.session.voice.tag(m.id,g.value)&&this.app.edits++},g.onblur=()=>{this.lastLog=null}}}return p},c=l("Expression history",i?.history?.recent);if(i?.events.length){ee("p",_("Brief changes"),c);for(let u of i.events)ee("p",o(u.start)+" "+_(u.label)+" · "+se(u.duration,2)+" s",c)}l("Gestures",i?.moves),l("Pause log",e.pauses,!0);let h=this.app.coach.events;if(h.length){let u=r("Coaching cues");u.className="coachLog";for(let d of h.slice(-8).reverse()){let f=e.peak>1?" · "+_("Speaker")+" "+d.speaker:"";ee("p",o(d.t)+f+" · "+_(yt[d.cue]),u)}}}};var zr=()=>performance.now()/1e3,ci=(n,e)=>Object.assign(document.createElement("canvas"),{width:n,height:e}),N=v("video"),zt=n=>n?.getTracks().forEach(e=>e.stop()),dn=(n,e)=>setTimeout(e,n),Yh=n=>new Promise(e=>setTimeout(e,n));async function hi(n,e){let t;try{return await Promise.race([n,new Promise((i,s)=>{t=setTimeout(()=>s(Error("timeout")),e)})])}finally{clearTimeout(t)}}function $h(n){if(n.audioTracks)return n.audioTracks.length>0;if(typeof n.mozHasAudio=="boolean")return n.mozHasAudio;if(n.captureStream&&n.readyState>=2)try{let e=n.captureStream(),t=e.getAudioTracks().length,i=e.getVideoTracks().length;if(zt(e),i)return t>0}catch{}return!0}var ys=(n,e,t)=>new Promise(i=>{let s=v("confirm");v("question").textContent=_(n),v("reason").textContent=_(e),v("yes").textContent=_(t),s.returnValue="",v("yes").onclick=()=>s.close("yes"),v("no").onclick=()=>s.close("no"),s.onclose=()=>i(s.returnValue==="yes"),s.showModal()}),Zh=(n,e)=>new Promise((t,i)=>{if(e.aborted)return i();if(n.readyState>=2&&n.videoWidth)return t();let s=!1,r=c=>{s||(s=!0,clearTimeout(l),n.removeEventListener("loadeddata",a),n.removeEventListener("error",o),e.removeEventListener("abort",o),c())},a=()=>r(t),o=()=>r(i),l=dn(18e3,o);e.addEventListener("abort",o,{once:!0}),n.addEventListener("loadeddata",a,{once:!0}),n.addEventListener("error",o,{once:!0})});async function Kh(n,e){n.duration===1/0&&await new Promise(t=>{let i=()=>{clearTimeout(r),n.removeEventListener("durationchange",s),n.removeEventListener("seeked",i),n.removeEventListener("error",i),e.removeEventListener("abort",i),t()},s=()=>{Number.isFinite(n.duration)&&i()},r=setTimeout(i,4500);n.addEventListener("durationchange",s),n.addEventListener("seeked",i),n.addEventListener("error",i),e.addEventListener("abort",i,{once:!0});try{n.currentTime=1e9}catch{i()}})}var xs=class{constructor(){this.running=!1,this.kind=null,this.done=!1,this.busy=!1,this.elapsed=0,this.seq=0,this.epoch=0,this.token=0,this.canRecord=!!Ut(),this.offline=!!(window.VideoEncoder&&window.VideoDecoder&&window.OffscreenCanvas),this.group=!0,this.limit=1/0,this.session=new un,this.lastUpdate=0,this.message="",this.error=!1,this.coach=new xn(this),this.ui=new li(this),this.bind(),this.reset(!1)}bind(){v("start").onclick=()=>this.open(null),v("load").onclick=()=>v("file").click(),v("file").onchange=e=>{let t=e.target.files?.[0];e.target.value="",t&&this.open(t)},v("verify").onclick=()=>this.verify(),v("info").addEventListener("close",()=>{this.testing&&(this.tested="",this.release())}),v("endSource").onclick=()=>this.close(),v("pause").onclick=()=>this.finish(),v("restart").onclick=()=>this.restart(),v("rec").onclick=async()=>{if(this.recording)return this.finish();if(!(this.arming||!this.kind||this.busy||this.cancelRender||this.finalizing)){this.arming=!0,this.coach.clear(),this.ui.update();try{await this.beginRecord()}catch{this.kind&&this.notify("Recording failed. Try 1080p in a current browser.",!0)}finally{this.arming=!1,this.ui.update()}}},v("play").onclick=()=>this.toggle(),v("listen").onclick=()=>this.sound(!this.audible),v("seek").oninput=()=>{this.kind!=="file"||this.recording||this.finalizing||(this.scrub=!0,this.pauseFile(),this.invalidate(),v("position").textContent=v("seek").value+" s")},v("seek").onchange=async()=>{if(this.kind!=="file"||this.recording||this.finalizing)return;let e=+v("seek").value;if(this.scrub=!1,!await this.allowReset()){this.repaint();return}this.seek(e,!1)},v("limit").onchange=()=>{if(this.recording||this.finalizing)return;let e=+v("limit").value||1/0;this.kind&&(this.done||this.t()>e)?this.notify("New length applies on restart."):(clearTimeout(this.exact),this.limit=e,this.running&&this.kind==="camera"&&Number.isFinite(e)&&(this.exact=dn(1e3*(e-this.t()),()=>this.finish(e)))),this.repaint()},v("multi").onchange=()=>{this.group=v("multi").checked,this.repaint()},v("log").onclick=()=>{let e=this.session.report(this.t());e.practice=v("target").value||null,e.coaching=this.coach.report(),si(new Blob([JSON.stringify(e)],{type:"application/json"}),"Speaker-Lens-"+Ft()+".json"),this.savedReport=this.reportVersion()},v("obj").onclick=()=>{let e=this.state(),t=e.selected;if(!t?.model||!this.top||v("obj").disabled)return;let i="# Track "+t.id+" at "+(e.origin+t.t).toFixed(3)+" seconds. Yaw "+t.model.yaw+` degrees.
`+Sr(t.model,this.top);si(new Blob([i],{type:"text/plain"}),"Face-"+t.id+"-"+Ft()+".obj")},v("snap").onclick=()=>{if(!this.kind)return;let e=ci(3840,2160);this.compose(e,this.state()),e.toBlob(t=>{t&&si(t,"Speaker-Lens-"+Ft()+".png")})},v("retry").onclick=()=>this.exportTake(this.retryTake),v("cancel").onclick=()=>this.cancelRender?.(),v("saveSource").onclick=()=>{this.original&&(this.original.saved=!0)},v("review").onclick=()=>{!this.lastMovie||this.recording||(this.kind==="file"&&this.pauseFile(),v("playback").src=this.lastMovie.url,v("movie").showModal())},v("movie").onclose=()=>{v("playback").pause(),v("playback").removeAttribute("src"),v("playback").load()},v("saveMovie").onclick=()=>{this.lastMovie&&(this.lastMovie.saved=!0)},N.onended=()=>{this.kind==="file"&&this.running&&this.finish(Math.max(0,N.duration-this.session.origin))},N.onerror=()=>{this.kind==="file"&&!this.busy&&this.close("This browser cannot play that file. Try an H.264 MP4 or open it in Chrome or Edge.")},window.addEventListener("pagehide",()=>{this.close(),this.engine?.terminate(),this.context?.close().catch(()=>{}),this.context=null,this.fileSource=null,this.fileGain=null,this.fileDest=null,this.worklet=null,this.audioLoaded=!1}),window.addEventListener("beforeunload",e=>{(this.recording||this.finalizing||this.cancelRender||this.retryTake||this.lastMovie&&!this.lastMovie.saved||this.unsaved())&&(e.preventDefault(),e.returnValue="")}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.recording&&this.finish(),this.kind==="file"&&this.pauseFile())})}uiTime(){return this.kind==="file"?Math.max(0,N.currentTime-this.session.origin):this.running?Math.max(0,zr()-this.base):this.elapsed}t(){return this.running?Math.min(this.limit,this.uiTime()):this.elapsed}state(){return this.session.state(this.t(),v("target").value)}repaint(){this.ui.draw(this.state())}notify(e="",t=!1){this.message=e,this.error=t,this.ui.update()}invalidate(){this.coach.clear(),this.epoch++,this.nextReset=!0,this.lastSent=-1,cancelAnimationFrame(this.timer),clearTimeout(this.exact),this.tap?.port.postMessage({id:this.epoch,start:!1,origin:0})}reset(e=!0,t=0){this.invalidate(),this.coach.reset(),this.running=!1,this.done=!1,this.elapsed=0,this.savedReport=null,this.edits=0,this.lastUpdate=0,this.session=new un(e&&!!this.tap&&!!this.audioTrack(),t),this.ui.lastLog=null,this.ui.peopleKey=null,this.ui.meshKey=null,this.ui.plotsKey=null,this.ui.voiceKey=null,this.limit=+v("limit").value||1/0,v("still").hidden=!0,v("still").width=1,v("still").height=1,this.notify(),this.repaint()}release(){this.token++,this.abort?.abort(),this.abort=null,this.engine?.terminate(),this.engine=null,this.pending=null,this.ready=!1,this.transfer=null,this.reader=null,this.frameErrors=0,this.rejectBoot?.(Error("closed")),this.rejectBoot=null,clearTimeout(this.bootTimeout),clearTimeout(this.frameTimeout)}async boot(e=!1){this.release();let t=Is();return this.engine=t,new Promise((i,s)=>{let r=a=>{if(this.engine===t){if(!this.ready){s(Error("model"));return}if(e){s(Error("check"));return}this.close("Tracking paused. Restart the source to try again.")}};this.rejectBoot=s,this.bootTimeout=dn(95e3,r),t.onerror=r,t.onmessage=async({data:a})=>{if(t===this.engine)if(a.type==="phase"){let o={face:"Loading face model…",hand:"Loading hand model…",body:"Loading pose model…"}[a.part];e?(this.tested=o,this.ui.update()):this.notify(o)}else if(a.type==="ready")if(this.top=a.top,this.pose=a.pose,e)try{let o=await createImageBitmap(ci(320,200));t.postMessage({type:"sample",seq:0,time:0,image:o,reset:!0,reach:!1,limit:1},[o])}catch{r()}else this.ready=!0,clearTimeout(this.bootTimeout),this.rejectBoot=null,i();else if(a.type==="frame"){if(e)return clearTimeout(this.bootTimeout),this.rejectBoot=null,a.count?r():i();let o=this.pending;if(!o||o.seq!==a.seq)return;if(this.pending=null,clearTimeout(this.frameTimeout),o.epoch===this.epoch&&this.kind&&a.time<=this.t()+.04){if(this.session.add(a),this.running){let l=this.session.state(a.time,v("target").value);this.coach.sample(l,a),this.recording?.take?.add(l,this.ui.angle,v("mirror").checked)}this.lastUpdate=performance.now(),this.running&&this.t()<this.limit&&this.t()-this.lastSent>=.036&&this.sample(this.t()),this.repaint(),this.encodeTick(this.t())}else this.kind&&!this.running&&!this.done&&!this.scrub&&this.sample(this.t())}else a.type==="problem"&&r(a)},t.postMessage({type:"start"})})}compatible(){return(xt||typeof MessageChannel=="function")&&typeof createImageBitmap=="function"}encoderFor(e,t){if(!this.offline)return Promise.resolve(null);let i=t?this.context?.sampleRate||48e3:0;if(this.preflight?.width!==e||this.preflight.rate!==i){let s=Qs(e,i).catch(()=>null);this.preflight={width:e,rate:i,job:s}}return this.preflight.job}async verify(){if(!(this.kind||this.testing||this.busy||this.opening)){if(!this.compatible()){this.tested="This browser cannot run tracking. Try a current browser.",this.ui.update();return}this.testing=!0,this.tested="Loading on-device tracking…",this.ui.update(),v("start").disabled=v("load").disabled=!0;try{await this.boot(!0),this.tested=this.pose?"Tracking engine ready":"Tracking engine ready. Pose support is limited."}catch(e){this.tested=e?.message==="closed"?"":"Tracking could not start. Check the connection or try a current browser."}finally{this.release(),this.testing=!1,this.ui.update()}}}async sample(e){if(this.pending||!this.ready||!this.kind||this.scrub||N.seeking||N.readyState<2||e-this.lastSent<(xt?.036:.2))return;let t=this.pending={epoch:this.epoch,seq:++this.seq};this.lastSent=e;try{let s=N.videoWidth,r=N.videoHeight,a=Math.min(1,2560/Math.max(s,r)),o=Math.round(s*a),l=Math.round(r*a);if((!this.transfer||this.transfer.width!==o||this.transfer.height!==l)&&(this.transfer=xt?new OffscreenCanvas(o,l):ci(o,l),this.reader=this.transfer.getContext("2d",{willReadFrequently:!0,alpha:!1})),!this.reader)throw Error("Frame buffer");this.reader.drawImage(N,0,0,o,l);let c=xt?this.transfer.transferToImageBitmap():await createImageBitmap(this.transfer);if(t!==this.pending||this.epoch!==t.epoch||!this.engine){c.close(),this.pending===t&&(this.pending=null);return}this.engine.postMessage({type:"sample",seq:t.seq,time:e,image:c,reset:this.nextReset,reach:v("reach").checked,limit:this.group?4:1,coachHands:this.coach.options.hands},[c]),this.frameTimeout=dn(1e4,()=>{this.pending===t&&this.close("Tracking paused. Restart the source to try again.")}),this.nextReset=!1,this.frameErrors=0}catch(i){this.kind&&t===this.pending&&(this.pending=null,++this.frameErrors>=3&&(console.error("Video frame unavailable",i.name),this.close("Tracking paused. Restart the source to try again.")))}}audioTrack(){return this.kind==="camera"?this.stream?.getAudioTracks()?.[0]:this.kind==="file"?this.fileDest?.stream?.getAudioTracks()[0]:null}sound(e){this.audible=!!e,this.fileGain?this.fileGain.gain.value=e?1:0:this.kind==="file"&&(N.muted=!e),this.ui.update()}async setupAudio(e){let t=this.context;if(!t||t.state==="closed")throw Error("audio context unavailable");let i=this.token;await hi(t.resume(),2200),i===this.token&&(e&&(this.fileSource||(this.fileSource=t.createMediaElementSource(N),this.fileGain=t.createGain(),this.fileGain.gain.value=0,this.fileSource.connect(this.fileGain),this.fileGain.connect(t.destination)),this.fileDest=t.createMediaStreamDestination(),this.fileSource.connect(this.fileDest),this.sound(!1),N.muted=!1),this.audioTrack()&&(this.audioLoaded||(this.worklet??=t.audioWorklet.addModule(rt("voice.js")).catch(s=>{throw this.worklet=null,s}),await hi(this.worklet,4200),this.audioLoaded=!0),i===this.token&&(this.audioSource=e?this.fileSource:t.createMediaStreamSource(this.stream),this.tap=new AudioWorkletNode(t,"stage-voice",{channelCount:1,channelCountMode:"explicit",outputChannelCount:[1]}),this.tap.port.onmessage=({data:{id:s,t:r,b:a,pcm:o}})=>{if(!this.running||s!==this.epoch||!this.session.voice.on)return;let l=this.audioBase+r,c=this.t();if(l>c+.19||l+.04>this.limit+.001){c>=this.limit&&this.finish(this.limit);return}if(this.kind==="file"&&Math.abs(l-this.t())>.23){this.audioStart();return}this.session.sound(l,a);let h=this.recording;if(h?.capture?.pcm&&o){let u=Math.round(this.limit*this.context.sampleRate),d=Math.min(o.length,Math.max(0,u-h.samples));d>0&&(h.capture.pcm(d===o.length?o:o.subarray(0,d)),h.samples+=d)}if(c>=this.limit){this.finish(this.limit);return}this.pending||this.sample(c),h&&this.encodeTick(c)},this.audioSource.connect(this.tap),this.tap.connect(t.destination))))}audioStart(){this.tap&&(this.audioBase=this.t(),this.tap.port.postMessage({id:this.epoch,origin:Math.round(this.context.currentTime*this.context.sampleRate),start:!0,encode:!1}))}stopAudio(){if(this.sound(!1),this.tap){this.tap.port.onmessage=null,this.tap.port.close(),this.tap.disconnect();try{this.audioSource?.disconnect(this.tap)}catch{}}if(this.tap=null,this.audioSource=null,this.fileDest){try{this.fileSource?.disconnect(this.fileDest)}catch{}zt(this.fileDest.stream),this.fileDest=null}this.context?.state==="running"&&this.context.suspend().catch(()=>{})}async open(e){if(this.kind||this.busy||this.testing||this.finalizing||this.cancelRender||this.opening)return;if(e&&!e.size)return this.notify("The selected file is empty. Choose another video.",!0);if(!this.compatible())return this.notify("This browser cannot run tracking. Try a current browser.",!0);if(!e&&!navigator.mediaDevices?.getUserMedia)return this.notify("No camera signal. Check the device or open a video.",!0);this.opening=!0;try{if(!await this.allowReset())return}finally{this.opening=!1}this.busy=!0,this.tested="",this.notify("Loading on-device tracking…");let t=!e&&v("mic").checked;if((e||t)&&window.AudioContext)try{this.context??=new AudioContext,this.context.resume().catch(()=>{})}catch{}this.encoderFor(+v("format").value,!!e||t);let i=this.boot(),s=this.token,r=()=>s===this.token,a="Tracking could not start. Check the connection or try a current browser.";try{if(await i,!r())return;if(this.abort=new AbortController,this.group=v("multi").checked,N.muted=!0,N.playsInline=!0,e)a="This browser cannot play that file. Try an H.264 MP4 or open it in Chrome or Edge.",this.notify("Opening video…"),this.sourceFile=e,this.fileURL=URL.createObjectURL(e),N.src=this.fileURL,N.load();else{a="No camera signal. Check the device or open a video.",this.notify("Waiting for camera");let l=navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);if(!l)throw Error();let c;try{c=await l({video:{facingMode:"user",width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:!1})}catch(h){throw["NotAllowedError","SecurityError"].includes(h.name)&&(a="Camera access was blocked. Allow it for this site or open a video."),h}if(!r()){zt(c);return}if(this.stream=c,t){a="Microphone unavailable. Allow it or turn off Microphone, then start again.";let h=await l({video:!1,audio:{channelCount:1,autoGainControl:!1,noiseSuppression:!1,echoCancellation:!1}});if(!r()){zt(h);return}if(!h.getAudioTracks().length)throw zt(h),Error();for(let u of h.getAudioTracks())c.addTrack(u)}a="No camera signal. Check the device or open a video.";for(let h of c.getTracks())h.onended=()=>{r()&&this.close(h.kind==="audio"?"Microphone disconnected. Recording stopped.":"Camera disconnected. The last take is available below.")};N.srcObject=c,await N.play()}if(!r()||(await Zh(N,this.abort.signal),!r())||(e&&N.duration===1/0&&await Kh(N,this.abort.signal),!r()))return;if(e&&(!Number.isFinite(N.duration)||N.duration<=0))throw Error();this.kind=e?"file":"camera";let o=!1;if(this.hasFileAudio=!!e&&$h(N),this.encoderFor(+v("format").value,this.hasFileAudio||t),this.hasFileAudio||t){this.notify("Preparing audio…");try{await this.setupAudio(!!e)}catch{o=!0}}if(!r())return;this.busy=!1,this.reset(),this.ui.view("live"),e?(v("seek").max=N.duration,await this.seek(0,!1,!0)):this.run(),o&&r()&&this.notify("Live sound analysis is unavailable in this browser.")}catch{r()&&this.close(a)}}close(e=""){(this.running||this.recording)&&this.finish(),this.invalidate(),this.release(),this.coach.close(),this.busy=this.scrub=!1,this.stopAudio(),zt(this.stream),this.stream=null,this.kind=null,N.pause(),N.muted=!0,N.srcObject=null,N.removeAttribute("src"),N.load(),this.fileURL&&URL.revokeObjectURL(this.fileURL),this.fileURL=null,this.sourceFile=null,this.hasFileAudio=!1,v("still").hidden=!0,v("still").width=1,v("still").height=1,this.done=!!this.session.frames,this.done||this.ui.view("45"),this.notify(e,!!e),this.repaint()}run(){if(!this.kind||this.running)return;this.running=!0,this.base=zr()-this.elapsed,this.done=!1,this.audioStart();let e=this.limit-this.t();if(Number.isFinite(e)&&this.kind==="camera"){let i=this.epoch;this.exact=dn(e*1e3,()=>{this.running&&i===this.epoch&&this.finish(this.limit)})}this.notify();let t=()=>{if(!this.running)return;let i=this.t(),s=performance.now();if(i>=this.limit)return this.finish(this.limit);this.sample(i),s-this.lastUpdate>85&&(this.repaint(),this.lastUpdate=s),this.recording&&!this.tap&&this.encodeTick(i),this.timer=requestAnimationFrame(t)};t()}async startFile(){if(this.kind!=="file"||this.busy||this.finalizing||this.cancelRender)return;let e=this.epoch;try{if(this.context&&await hi(this.context.resume(),2e3).catch(()=>this.notify("Audio is unavailable. Play the video without voice analysis.")),this.kind!=="file"||e!==this.epoch)return;await N.play(),this.kind==="file"&&!N.paused&&e===this.epoch&&this.run()}catch{e===this.epoch&&(this.recording&&this.finish(),this.notify("Tap to play"))}}pauseFile(){this.kind!=="file"||this.recording||(this.coach.clear(),this.elapsed=this.t(),this.running=!1,N.pause(),cancelAnimationFrame(this.timer),this.tap?.port.postMessage({id:this.epoch,start:!1,origin:0}),this.ui.update(),this.repaint())}async toggle(){return this.running?this.pauseFile():this.done?this.restart():this.startFile()}async seek(e,t,i=!1){if(this.kind!=="file")return;N.pause(),e=Math.min(Math.max(0,e),Math.max(0,N.duration-.01)),this.reset(!0,e);let s=this.epoch;if(i||Math.abs(N.currentTime-e)>1e-4||N.seeking){let r=new Promise(a=>N.addEventListener("seeked",a,{once:!0}));N.currentTime=e,await Promise.race([r,Yh(3e3)])}s!==this.epoch||this.kind!=="file"||(this.sample(0),this.repaint(),t&&await this.startFile())}reportVersion(){return[this.session.frames,this.session.voice.samples.length,this.edits,v("target").value].join("/")}unsaved(){return this.savedReport!==this.reportVersion()&&(this.edits>0||(this.session.frames>=2||this.session.voice.coverage>0)&&this.t()>=.65)}async allowReset(){return this.unsaved()?(this.kind==="file"&&this.running&&this.pauseFile(),ys("Start a new take?","This clears the current measurements. Save the report first to keep them.","Start over")):!0}async restart(){if(!(!this.kind||this.recording||this.finalizing||this.arming||this.cancelRender||this.busy)&&await this.allowReset()){if(this.kind==="file")return this.seek(0,!0);this.kind&&(this.reset(),this.run())}}finish(e=this.t()){if(!(!this.kind||this.done)){if(this.coach.clear(),this.elapsed=Math.min(e,this.limit),this.running=!1,this.done=!0,cancelAnimationFrame(this.timer),clearTimeout(this.exact),this.tap?.port.postMessage({id:this.epoch,start:!1,origin:0}),this.kind==="file"&&N.pause(),this.kind==="camera"&&N.videoWidth){let t=v("still");t.width=N.videoWidth,t.height=N.videoHeight;try{t.getContext("2d").drawImage(N,0,0),t.hidden=!1}catch{}}if(this.recording){let t=this.recording;this.recording=null,this.finalizing=!0,t.elapsed=this.elapsed,this.notify("Finishing recording…"),t.take?t.take.stop(t.elapsed,this.session.voice):(this.compose(t.canvas,this.state()),t.capture.stop())}else this.ui.update();this.repaint()}}encodeTick(e){let t=this.recording;!t?.capture||!this.running||e>=this.limit||(t.capture.wants?!t.capture.wants(e):performance.now()-t.last<31)||(this.compose(t.canvas,this.state()),t.last=performance.now(),t.capture.frame?.(e),t.capture.stream?.getVideoTracks()?.[0]?.requestFrame?.())}compose(e,t){Ir(e,v("still").hidden?N:v("still"),t,this.top,this.ui.angle,v("mirror").checked)}movieReady(e){this.lastMovie&&URL.revokeObjectURL(this.lastMovie.url),this.lastMovie={...e,url:URL.createObjectURL(e.blob),saved:!1},v("saveMovie").href=this.lastMovie.url,v("saveMovie").download="Speaker-Lens-"+Ft()+"."+e.ext}exportTake(e){!e?.file||this.cancelRender||(this.retryTake===e&&(e.width=+v("format").value),this.original&&URL.revokeObjectURL(this.original.url),this.original=null,v("saveSource").removeAttribute("href"),e.extension&&(this.original={url:URL.createObjectURL(e.file)},v("saveSource").href=this.original.url,v("saveSource").download="Original-"+Ft()+"."+e.extension),this.retryTake=e,this.percent=v("progress").value=0,this.cancelRender=Dr(e,t=>{this.percent=t,v("progress").value=t,v("renderLabel").textContent=_("Export")+"  "+(e.width===3840?"4K":"1080p")+"  ·  "+t+"%"},(t,i)=>{if(this.cancelRender=null,t?.blob)this.movieReady(t),this.retryTake=null,this.notify(e.limit?"Recording stopped at the browser size limit.":"Recording saved in this tab. Download before leaving.");else{if(i==="input"){this.retryTake=null,this.notify("Keep recording a little longer before stopping.",!0);return}this.notify(i==="timeout"?"The export stopped responding. Try again at 1080p.":i==="cancel"?"Export canceled. Retry or save your source.":i==="codec"?"Encoding unavailable. Keep the original.":"Export failed. Retry at 1080p or keep the original.",i!=="cancel")}}),this.notify())}clearPrevious(){this.retryTake=null,this.original&&URL.revokeObjectURL(this.original.url),this.lastMovie&&URL.revokeObjectURL(this.lastMovie.url),this.original=this.lastMovie=null;for(let e of["saveSource","saveMovie"])v(e).removeAttribute("href")}async beginRecord(){if(!this.kind||this.recording||this.busy||this.finalizing)return;let e=this.token;if((this.retryTake||this.lastMovie&&!this.lastMovie.saved)&&!await ys("Replace unsaved recording?","Download the previous video before recording again if you want to keep it.","Replace")||!this.kind||e!==this.token)return;this.kind==="file"&&this.running&&this.pauseFile();let t=this.audioTrack(),i=+v("format").value,s=!1;if(this.offline){let o=t||this.hasFileAudio;s=!!await hi(this.encoderFor(i,o),4e3).catch(()=>null)}if(!this.kind||e!==this.token)return;if(!s&&!this.canRecord)return this.notify("Recording failed. Try 1080p in a current browser.",!0);let r=this.kind==="file"?this.hasFileAudio?"This browser cannot record the source audio. Continue without sound?":"This video has no audio track. Record the picture only?":"Your microphone is off. Cancel to turn it on before starting the camera.";if(!t&&!(s&&this.hasFileAudio)&&!await ys("Record without sound?",r,"Record silently")||!await this.allowReset()||e!==this.token||(this.kind==="file"?await this.seek(this.done?0:N.currentTime,!1):this.reset(),!this.kind||e!==this.token))return;let a={last:-1,elapsed:0};if(s){let o=new ri({file:this.sourceFile,offset:this.session.origin,width:i,top:this.top});try{o.start(this.stream,!!t,l=>{if(this.finalizing=!1,!l.file)return this.notify("Recording failed. Try 1080p in a current browser.",!0);this.exportTake(l)},()=>{o.limit=!0,this.finish()}),a.take=o,this.recording=a,this.clearPrevious(),this.ui.update(),this.kind==="file"?await this.startFile():this.run();return}catch{o.release()}}if(a.canvas=ci(i,i*9/16),!(!this.kind||this.recording||this.token!==e))try{this.compose(a.canvas,this.state());let o=c=>{this.recording===a&&(this.recording=null,this.finish()),this.finalizing=!1,c.blob&&this.movieReady({...c,elapsed:a.elapsed}),a.canvas.width=1,a.canvas.height=1,this.notify(c.error?"Recording failed. Try 1080p in a current browser.":a.limit?"Recording stopped at the browser size limit.":"Recording saved in this tab. Download before leaving.",c.error)},l=()=>{a.limit=!0,this.finish()};a.capture=Pr(a.canvas,t,o,l),a.capture.stream.getVideoTracks()[0]?.requestFrame?.(),this.recording=a,this.clearPrevious(),this.ui.update(),this.kind==="file"?await this.startFile():this.run()}catch{this.kind==="camera"&&this.run(),this.notify("Recording failed. Try 1080p in a current browser.",!0)}}};new xs;})();
