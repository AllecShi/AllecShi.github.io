/* Local figure keys. Chapters share SVG ids, so resolve each key within its chapter.
   Typeset the explanation on the first expansion only. Works under file://. */
(function(){
  var chapter = Number(document.currentScript.dataset.chapter);

  function note(ids, title, explanation){
    ids.split(' ').forEach(function(id){
      var svg = document.getElementById(id);
      if (!svg) return;
      var tools = document.createElement('div');
      tools.className = 'figure-tools';
      var key = document.createElement('details'), summary = document.createElement('summary');
      summary.textContent = '图中符号 · ' + title;
      key.appendChild(summary);
      key.addEventListener('toggle', function(){
        if (!key.open || key.children.length > 1) return;
        var body = document.createElement('div');
        body.textContent = explanation;
        renderMathInElement(body, {delimiters:[{left:'$',right:'$',display:false}], throwOnError:false, strict:false});
        key.appendChild(body);
      });
      var zoom = document.createElement('button');
      zoom.type = 'button'; zoom.textContent = '放大';
      zoom.setAttribute('aria-label', '放大图片 · ' + title);
      zoom.setAttribute('aria-haspopup', 'dialog');
      zoom.addEventListener('click', function(){ enlarge(svg, title); });
      svg.addEventListener('click', function(){ enlarge(svg, title); });
      svg.setAttribute('role','img');
      var label = svg.getAttribute('aria-label');
      if (!label || label === '数值示例') svg.setAttribute('aria-label', title);
      svg.classList.add('can-zoom');
      tools.appendChild(key); tools.appendChild(zoom);
      svg.after(tools);
    });
  }

  // Only one in-page, short-lived copy. Give every marker a distinct id in the copy.
  function enlarge(svg, title){
    var dialog = document.createElement('dialog');
    dialog.className = 'figure-view';
    dialog.setAttribute('aria-label', title);
    var close = document.createElement('button');
    close.type = 'button'; close.textContent = '关闭';
    // The native close event can be delayed when the browser throttles frames.
    function dismiss(){ dialog.close(); dialog.remove(); }
    close.addEventListener('click', dismiss);
    dialog.addEventListener('cancel', function(e){ e.preventDefault(); dismiss(); });
    var heading = document.createElement('div');
    heading.className = 'figure-heading'; heading.textContent = title; heading.appendChild(close);
    var pane = document.createElement('div'); pane.className = 'figure-pane';
    var copy = svg.cloneNode(true);
    copy.removeAttribute('id');
    copy.classList.remove('can-zoom', 'sz', 'numon');
    copy.querySelectorAll('[id]').forEach(function(n){ n.id = 'zoom-' + n.id; });
    copy.querySelectorAll('[marker-start],[marker-end]').forEach(function(n){
      ['marker-start','marker-end'].forEach(function(a){
        if (n.hasAttribute(a)) n.setAttribute(a, n.getAttribute(a).replace('url(#','url(#zoom-'));
      });
    });
    copy.addEventListener('click', dismiss);
    pane.appendChild(copy);
    dialog.appendChild(heading); dialog.appendChild(pane); document.body.appendChild(dialog);
    dialog.showModal();
  }

  document.querySelectorAll('svg[data-lesson]').forEach(function(svg){
    note(svg.id,svg.getAttribute('aria-label'),'空心圆标端口，实心点为导线连接或特别标出的数据点。电路中的正负号给出电压参考方向，箭头规定电流方向。电阻单位 kΩ 与电流单位 mA 配合时，压降单位为 V。坐标图请按各轴标出的单位读数。');
  });
  switch (chapter){
    case 1:
      note('sigs', '模拟信号与数字信号',
        String.raw`横轴 $t$ 是时间，纵轴 $u$ 是电压。模拟信号在一段范围内连续取值，右图的高低电平分别表示逻辑 1、0。`);
      note('ampModel ampBars', '从信号源到负载',
        String.raw`$v_s$ 是源电压，$R_s$ 是源内阻。$v_i$ 是输入电阻 $R_i$ 两端的电压。菱形表示受控电压源，开路电压为 $A_{vo}v_i$。输出电阻 $R_o$ 与负载 $R_L$ 分压，得到 $v_o$。从信号源算起的增益 $A_{vs}=v_o/v_s$ 要计入两次分压。`);
      note('lattice', '硅原子与共价键',
        String.raw`Si 表示硅原子，双线表示共价键，两个蓝点是一对共用电子。蓝色虚线标出电子离开共价键的方向，红色空圈是留下的空穴。`);
      note('pureSi', '成对产生',
        String.raw`Si 是硅原子。一个电子挣脱共价键，蓝点表示得到的自由电子，红圈表示原处留下的空穴。`);
      note('donorSi', '施主磷',
        String.raw`P 是磷的元素符号。五个价电子中有四个参与成键，余下一个容易脱离，成为蓝点所示的自由电子。磷原子失去电子后成为固定的正离子。`);
      note('acceptorSi', '受主硼',
        String.raw`B 是硼的元素符号。它从邻近的共价键接受一个电子后成为固定的负离子。共价键上留下一个空穴，用红圈表示。`);
      note('form biasSvg', '载流子与内电场',
        String.raw`P 区多数载流子为空穴，N 区为电子。蓝点表示可移动电子，红色空圈表示空穴，带正负号的圆表示固定离子。耗尽层内电场从 N 区指向 P 区。正偏使势垒降低，反偏使势垒升高。`);
      note('ivSvg dsym', '阳极、阴极与正方向',
        String.raw`二极管 D 的阳极 A 接 P 区，阴极 K 接 N 区，符号中的短横线标出 K。电压按 A 减 K，电流 $i_D$ 按 A 流向 K 为正。反向击穿处的横坐标是负值，$U_{\rm BR}$ 表示反压的大小。`);
      note('m1 m2 m3', '三种导通模型',
        String.raw`横轴 $u_D$ 为正向压降，纵轴 $i_D$ 为正向电流。虚线表示实际特性，实线表示模型。竖直段对应恒定压降，倾斜段的斜率是 $1/r_d$，$r_d$ 为导通段的增量电阻。`);
      note('ex1 ex1b', '负电源与节点电位',
        String.raw`VD 表示二极管。取 B 为零电位，P 是阳极，A 是阴极，$U_{AB}=U_A-U_B$。先按电池长线为正极求出各端对地电位。若导通，$I_D$ 经二极管和电阻 R 流向较低电位。`);
      note('ex2', '二极管与负载并联',
        String.raw`$U_o$ 取右端上正下负，也就是二极管 D 的端电压。假定 D 截止时，先用两个电阻分压。导通时，串联电阻中的电流要分给 D 和右侧负载。`);
      note('ex3', '共阴极电路',
        String.raw`$D_1,D_2$ 的阴极都接 A，阳极分别接负电源和 B。$U_{AB}$ 取 A 减 B。先找阳极电位较高的一支，再用算出的 A 点电位检验另一支是否截止。`);
      note('gate', '二极管与门',
        String.raw`$u_{I1},u_{I2}$ 是两个输入电平，$u_o$ 是公共阳极电位。电源 $V_{CC}$ 经上拉电阻供电。低电平输入能经相应二极管把输出拉低。两输入等电位时，理想模型只能确定总电流。`);
      note('clip1 clipw1', '单向限幅',
        String.raw`$u_i$ 为输入，$u_o$ 为输出，均对下方公共线测量。R 限流，8 V 电源给出比较基准。采用理想二极管模型，$u_o=\min(u_i,8\,\mathrm V)$。横轴 $\omega t$ 是正弦信号的相位。`);
      note('clip2 clipw2', '双向限幅',
        String.raw`$D_1$ 管正峰，$D_2$ 管负峰。两路电池极性相反，给出上下限。理想模型下，两管都关断时 R 无压降，输出跟随输入。曲线中虚线为 $u_i$，实线为 $u_o$。`);
      note('half bridgeP bridgeN rectw', '整流回路的方向',
        String.raw`$u_2=u_a-u_b$ 是交流输入，$u_o$ 是负载 $R_L$ 上端相对下端的电压。$i_o$ 取自上向下。理想半波输出为 $\max(0,u_2)$，桥式输出为 $|u_2|$。从本图的交流正端沿二极管正向追到负载，再沿回路返回负端。`);
      note('zIV zCir exZd', '稳压管电压和分流',
        String.raw`$D_Z$ 反接，阴极接输出正端。$U_I$ 是输入电压，$U_o$ 是负载电压。串联电阻 R 中的 $I_R$ 分成稳压管电流 $I_Z$ 与负载电流 $I_L$。稳压必须满足 $I_{Z\min}\le I_Z\le I_{ZM}$，还需核对功耗。`);
      break;
    case 2:
      note('ccFollower', '射极跟随器的分流',
        String.raw`b 是基极，E 是发射极。集电极接电源，交流电位固定。$i_e$ 在 E 点分为 $i_{R_E}$ 和 $i_L$。$u_i$ 对地取自基极，$u_o$ 对地取自发射极，二者之差就是 $u_{be}$。`);
      note('structSvg syms trans', '三个电极与电流',
        String.raw`e、b、c 分别是发射极、基极、集电极。符号中的箭头在发射极上，NPN 向外，PNP 向内。NPN 放大时 $V_{BB}$ 给发射结正偏，$V_{CC}$ 使集电结反偏。$I_B,I_C$ 流入管内，$I_E$ 流出，$I_E=I_B+I_C$。电子运动方向与常规电流相反。`);
      note('ibBars cfg', '共射、共基、共集',
        String.raw`以两端口共用的电极命名。CE、CB、CC 的公共端依次是 e、b、c。按电流大小计算，$\beta=I_C/I_B$，$\alpha=I_C/I_E=\beta/(1+\beta)$。发射极电流还包含基极电流。`);
      note('judge3', '先假设，再验算',
        String.raw`左侧电压通过基极电阻确定 $I_B$，上方电源通过集电极电阻限制 $I_C$。先查发射结能否正偏，再用 $I_C=\beta I_B$ 试算集电极电位，若低于基极电位，应重新判断饱和。`);
      note('dvRbe', '管内结电压与外端口电压',
        String.raw`$B'$ 是基区体电阻 $r_{bb'}$ 的内端。图中横轴取 $u_{B'E}$，纵轴为基极电流 $i_B$。沿 Q 点切线读出的 $13\,\mathrm{mV}/20\,\mu\mathrm A=650\,\Omega$ 是发射结折算到基极的电阻。外部 b、e 之间还串有 $200\,\Omega$，故 $r_{be}=850\,\Omega$。`);
      note('inC dongjing', '输入特性和切线',
        String.raw`$u_{BE}$ 取基极减发射极，$i_B$ 流入基极，Q 为静态工作点。固定 $u_{CE}$，在 Q 附近用切线读出 $\Delta u_{BE}/\Delta i_B$。结的增量电阻与基区体电阻 $r_{bb'}$ 串联才是完整的 $r_{be}$。`);
      note('outC outBig ll exSatD', '输出特性与负载线',
        String.raw`横轴 $u_{CE}$ 是集电极相对发射极电压，纵轴 $i_C$ 为流入集电极的电流。每条输出特性曲线对应固定基极电流 $i_B$。接入 $R_c$ 后还要满足 $u_{CE}+i_C R_c=V_{CC}$，两条约束的交点为 Q。`);
      note('soa', '器件极限',
        String.raw`$I_{CM}$ 为集电极最大允许电流，$U_{(\mathrm{BR})CEO}$ 为基极开路时的击穿电压，$P_{CM}$ 为最大允许耗散功率。图中双曲线满足 $u_{CE}i_C=P_{CM}$，三项限制都需满足。`);
      note('ceCir dcPath acPath ex1 ex2', '共射放大器各支路',
        String.raw`$V_{CC}$ 供电，$R_b$ 设定基极偏置，$R_c$ 把集电极电流变化转换成电压，$R_e$ 是发射极电阻。$C_1,C_2$ 分别耦合输入和输出，$R_L$ 是负载。求静态时电容开路，求中频增益时电源端为交流地，$R_c$ 与 $R_L$ 并联。`);
      note('waves dist swing2', '瞬时量与摆幅',
        String.raw`$u_i$ 为交流输入，$u_{BE},i_B,i_C,u_{CE}$ 含直流偏置。$u_o$ 是去掉静态分量后的输出。输入升高使 $i_C$ 增大，$u_{CE}$ 降低。由 Q 向饱和、截止两侧分别量出电压余量，较小者决定最大对称峰值。`);
      note('hmodel', '三个端点和电流方向',
        String.raw`b 为基极，c 为集电极，e 为发射极。$u_{be}$ 取 b 相对 e 的电压，$i_b=u_{be}/r_{be}$。菱形源的电流 $i_c=\beta i_b$ 从 c 指向 e，$\beta$ 为小信号电流放大倍数。两路汇合后，从 e 流出的 $i_e=(1+\beta)i_b$。`);
      note('ceSS exSupD', '小信号电流如何闭合',
        String.raw`b、c、e 是模型的三个端点。$i_b$ 流入 $r_{be}$，菱形源的 $\beta i_b$ 从 c 指向 e。$R_s$ 和输入电阻 $R_i$ 对 $u_s$ 分压，$u_i=i_b r_{be}$。输出端只有 $R_c$ 和 $R_L$ 时，$u_o=-\beta i_b(R_c\parallel R_L)$。`);
      break;
    case 3:
      note('tree jfetS', '器件与电极',
        String.raw`FET 是场效应管。JFET 使用 PN 结控制沟道，MOSFET 使用绝缘栅。g、s、d 是栅极、源极、漏极。N 沟道以电子导电，P 沟道以空穴导电。白色耗尽区扩展时，可导电的沟道变窄。`);
      note('jTr jOutC', '转移曲线与输出曲线',
        String.raw`$u_{GS}$ 和 $u_{DS}$ 均以源极为负端，$i_D$ 取流入漏极为正。$U_{PN}$ 是 N 沟道夹断电压，$I_{DSS}$ 是 $u_{GS}=0$ 时的饱和电流。预夹断边界为 $u_{DS}=u_{GS}-U_{PN}$。`);
      note('mosS mosC exSat3', '阈值和过驱动电压',
        String.raw`B 为衬底，图中与源极 s 相接。$U_{TN}$ 为增强型 NMOS 阈值，$u_{GS}-U_{TN}$ 为过驱动电压。导通后比较 $u_{DS}$ 和过驱动电压来判断工作区。$K_n$ 是平方律系数，$W/L$ 是沟道宽长比。`);
      note('f0 f1 f2 f3', '看沟道和箭头',
        String.raw`g、d、s 分别为栅、漏、源。沟道断开表示增强型，连续表示耗尽型。$U_{TN},U_{TP}$ 表示 N、P 沟道的开启电压，$U_{PN},U_{PP}$ 表示关断电压。统一用流入 d 的方向作 $i_D$ 正向，P 沟道曲线在横轴下方。`);
      note('dc1 dc2 ex3d dc4', '从节点电位求管压降',
        String.raw`$V_{DD}$ 与 $-V_{SS}$ 是电源端电位。$R_{g1},R_{g2}$ 设定栅极电位，理想栅极无直流电流，串联的 $R_g$ 或 $R_{g3}$ 上没有直流压降。$R_d$ 在漏极，R 在源极。分别求 g、d、s 对地电位，再相减得到 $U_{GS},U_{DS}$。`);
      note('fetSS cs exLamD cd', '跨导与电流方向',
        String.raw`$u_{gs}$ 取栅极减源极，$g_m$ 是 Q 点的跨导，$r_{ds}$ 是漏源间小信号电阻。受控电流 $g_mu_{gs}$ 始终从 d 指向 s。共源级从 d 取输出，增益为负。共漏级的 d 接交流地，电流从下方向上流入 s，输出同相。$R_s$ 是信号源内阻，R 是源极电阻。`);
      break;
    case 4:
      note('full exB mult', '频率、增益和带宽',
        String.raw`横轴频率 $f$ 以 Hz 计，按对数刻度排列，k、M、G 依次代表千、百万、十亿。$A_u$ 从放大器输入端算起，$A_{us}$ 从信号源算起。增益比中频低约 3 dB 处为 $f_L,f_H$，带宽 $BW=f_H-f_L$。$\varphi$ 是输出相对输入的相位。`);
      note('lpC hpC bode', '输出取在哪个元件上',
        String.raw`$V_i,V_o$ 分别为输入、输出相量，正端在上。跨 C 取输出为低通，跨 R 取输出为高通。$A_V=V_o/V_i$，在 $1/(2\pi RC)$ 处幅度为通带的 $1/\sqrt2$，相位分别是 $-45^\circ$ 和 $+45^\circ$。`);
      note('pi betaB', '混合 π 模型',
        String.raw`b 为外基极，$b'$ 为内基极，c 为集电极，e 为发射极。$r_{bb'}$ 是基区体电阻，$r_{b'e},C_{b'e}$ 并联，$C_{b'c}$ 跨接输入与输出。$g_mU_{b'e}$ 从 c 流向 e，$r_{ce}$ 是输出电阻。$\beta_0$ 指低频电流增益，$f_\beta$ 为其截止频率，$f_T$ 为单位增益频率。`);
      note('miller mBars hEq', '密勒等效与上限频率',
        String.raw`1、2 是跨接电容的输入端、输出端。$K=U_2/U_1$ 含符号，$C_{M1}=(1-K)C_{b'c}$，$C_{M2}=(1-1/K)C_{b'c}$。反相放大使输入电容增大。$U_s'$ 与 R 为等效信号源和内阻，$C=C_{b'e}+C_{M1}$，$R_L'$ 为交流等效负载。`);
      note('lowC', '耦合电容与下限频率',
        String.raw`输入侧 $C_1$ 看到 $R_s+r_{be}$，输出侧 $C_{b2}$ 看到 $R_c+R_L$。分别用 $1/(2\pi R_{\rm eq}C)$ 算 $f_{L1}$ 和 $f_{L2}$。$i_b$ 流入基极，$\beta i_b$ 是集电极受控电流。`);
      break;
    case 5:
      note('driftS', '零点漂移如何传递',
        String.raw`$u_i$ 是输入电压，$u_o$ 是末级输出。即使输入为零，第一级输出中的漂移 $\Delta U$ 仍会经后两级的增益 $A_2,A_3$ 放大。横轴 $t$ 是时间。`);
      note('diff ccDiff dvQ ex5d ex8 ex8s', '差分对的偏置与输出',
        String.raw`$T_1,T_2$ 为左右两管，$R_B$ 为基极电阻，$R_C$ 为集电极电阻。两管共用尾电阻 $R_E$ 或恒流管 $T_3$。$I_O$ 指总尾电流，$r_{ce3}$ 是尾管的小信号输出电阻。双端输出按左集电极减右集电极取值，对称静态下跨接的 $R_L$ 无电流。`);
      note('dvDec dec ex1d ex7d exSup', '分解两路输入',
        String.raw`$u_{ic}=(u_{i1}+u_{i2})/2$ 是共同部分，$u_{id}=u_{i1}-u_{i2}$ 是两端之差。左、右两臂的差模分量分别为 $+u_{id}/2$ 和 $-u_{id}/2$。每侧共模增益相同，差模输出反号，相减可消去共模。`);
      note('dvKdb ex2d', '增益和分贝',
        String.raw`$A_{ud}$、$A_{uc}$ 分别为差模和共模电压增益。用绝对值相除得到 $K_{\rm CMRR}$。图上横轴为对数刻度，用 dB 表示时，两点之差为 $20\lg|A_{ud}/A_{uc}|$。`);
      note('qhalf dvRE dmode cmode', '尾电阻上的总电流',
        String.raw`静态时尾电阻通过 $2I_E$。交流时两个箭头都以流入公共点 E 为正，$\Delta i_{RE}=\Delta i_{e1}+\Delta i_{e2}$。差模时相消，E 为交流地。共模时相加，每侧半电路要用 $2R_E$。`);
      note('halfSS ex3a ex6d ex9a', '差模半电路',
        String.raw`B、C、E 为基极、集电极、发射极。差模时 E 为交流地，左管得到 $u_{id}/2$。$i_b$ 控制从 C 到 E 的 $\beta i_b$。$R_C$ 与半电路负载并联。单端只取一侧，双端取两侧之差。`);
      note('dvRL2', '双端负载的中点',
        String.raw`$C_1,C_2$ 在此处代表两个集电极。两端信号大小相等、符号相反，负载 $R_L$ 的中点电位为零。两半的电流相同，左半电路从集电极到交流地只跨 $R_L/2$。`);
      note('dvRid ex10d', '从两个输入端看进去',
        String.raw`$R_{id}=u_{id}/i_b$。取测试电流从左端进入、右端流出。$r_{be}$ 是每管输入电阻，$R_B$ 是外接基极电阻。若有调零电位器 $R_w$，每半段折算到基极为 $(1+\beta)R_w/2$，两侧阻值相加。`);
      note('dvAc ex3b ex4d ex9b', '共模半电路',
        String.raw`$u_{ic}$ 同时加在两端，公共点 E 电位随输入变化。每侧尾支路用 $2R_E$，恒流源模型中改用两倍的输出电阻。$u_{oc1}$ 是左侧共模输出，$A_{uc}=u_{oc1}/u_{ic}$。接地负载 $R_L$ 与 $R_C$ 并联。`);
      note('mirror widlar', '镜像电流的去向',
        String.raw`参考电阻 R 中的 $I_R$ 供给 $T_1$ 集电极和两个基极。$I_O$ 是经负载 $R_L$ 流入 $T_2$ 的电流。加入 $R_{E2}$ 后，两管基极等电位，$U_{BE1}-U_{BE2}=I_{E2}R_{E2}$，输出电流下降。`);
      note('tf', '输出符号和中心斜率',
        String.raw`$u_{id}$ 与 $u_{od}$ 均按左端减右端。$I_O$ 是总尾电流，$R_C$ 是单侧集电极电阻，$V_T$ 为热电压。实曲线表示电流逐渐转到一侧，红线为原点切线。右端趋向 $-I_OR_C$，左端趋向 $+I_OR_C$。`);
      break;
    case 6:
      note('block sym vtc', '看清两个输入端',
        String.raw`$u_+$ 是同相端电位，$u_-$ 是反相端电位，均对地测量。三角形内的正负号标出输入端的作用。$A_{od}$ 为开环差模增益，$u_O$ 为输出电压，$\pm U_{om}$ 为上下限。横轴正方向对应 $u_+>u_-$。`);
      note('dvFb states sat6', '反馈和饱和',
        String.raw`$u_I$ 是外部输入，$F$ 是反馈系数，$Fu_O$ 返回输入端。输出接回反相端时，试算 $u_O=A_{od}(u_I-Fu_O)$。必须在输出摆幅以内，才能按线性负反馈处理。实线水平段表示饱和。`);
      note('inv non propW fol ref', '比例放大与跟随',
        String.raw`$R_F$ 将输出接回反相端，$R_1$ 与它一起决定增益，$R_2$ 用于平衡直流电阻。反相接法的输入电流经反馈支路流走。同相接法的电流从输出经过分压支路到地。跟随器把输出直接接回反相端，$u_O\approx u_+$。`);
      note('sumInv dvSumNon sub', '输入电流在何处相加',
        String.raw`$u_{I1},u_{I2}$ 是两个输入，$R_{11},R_{12}$ 接反相端，$R_{21},R_{22}$ 接同相端。反相求和时 $i_F=i_{I1}+i_{I2}$。同相端要先算分压，再令 $u_-\approx u_+$。减法器中电阻电流为负，表示流回输入源。`);
      note('ex1 ex2', '两级运放的中间量',
        String.raw`$A_1,A_2$ 分别是前级和后级，$u_{O1}$ 是前级输出。先分别标出每一级的同相端电位和反馈电阻，再把 $u_{O1}$ 当作后级的一个输入。后级求和时，电阻电压取两端电位之差。`);
      note('intC dvIntP intW', '积分电流和初值',
        String.raw`$R_1$ 是输入电阻，$C_F$ 是反馈电容，$i_C$ 以从反相节点流向输出为正。虚地条件下 $u_I/R_1=-C_F\,\mathrm d u_O/\mathrm dt$。波形起点由电容初始电压决定，输入变号时斜率也变号。`);
      note('dvDifC dvDifP', '微分与噪声',
        String.raw`输入电容 $C_1$ 把电压变化率转换成电流 $i_1=C_1\,\mathrm d u_I/\mathrm dt$，反馈电阻 $R_F$ 把电流转换成 $u_O=-R_Fi_1$。上图的小幅高频波动在下图明显放大。`);
      note('cmp1 hys hysW ex1h ex1w ex2c ex2w', '反相比较器的门限',
        String.raw`输入接反相端。$U_R$ 是外加参考，$u_+$ 给出当前门限。引入正反馈 $R_F$ 后，先代入翻转前的输出电平求门限。输入上升越过上门限时输出跳低，下降越过下门限时跳高。两门限之差为回差 $\Delta U$。`);
      note('nhys nloop', '同相比较器的门限',
        String.raw`反相端接地，输入经 $R_1$、输出经 $R_2$ 汇到同相端。翻转前令 $u_+=0$，有 $u_i/R_1+u_O/R_2=0$。上门限 $U_{+H}$ 对应原来输出为低，下门限 $U_{+L}$ 对应原来输出为高。`);
      break;
    case 7:
      note('blk exBlk afPlot', '反馈量与净输入',
        String.raw`$x_i$ 是输入，$x_o$ 是输出，反馈量 $x_f=Fx_o$，净输入 $x_{id}=x_i-x_f$。基本增益 $A=x_o/x_{id}$，闭环增益 $A_f=x_o/x_i$。$AF$ 为环路增益，$1+AF$ 为反馈深度。横坐标 $\lg A=2$ 表示 $A=100$。`);
      note('fbPath', '沿三个回路找反馈',
        String.raw`$A_1,A_2$ 分别是前后级。$A_1$ 的输出直接接自己的反相端，$R_5$ 将后级输出送回后级反相端。$R_2$ 跨两级，接到 $R_1$ 后的同相端。$R_3$ 是级间输入电阻，$R_4$ 给后级同相端提供直流通路。`);
      note('reQ dcA dcB ceP', '发射极反馈',
        String.raw`$R_{b1},R_{b2}$ 决定基极偏置，$R_c$ 接集电极，$R_e$ 接发射极。$C_{b1},C_{b2}$ 耦合输入和负载 $R_L$。$U_B,U_E,I_E$ 是静态量，$u_f=i_eR_e$ 是未旁路时的反馈电压。若 $C_e$ 在中频近似短路，交流反馈减弱，直流反馈保留。`);
      note('polN polP', '端子正负号与变化方向',
        String.raw`运放内的 $+$、$-$ 分别指同相端、反相端。括号中的正负号表示相对静态值上升或下降。输入经 $R_1$，输出经 $R_2$ 回到同一个节点。观察输出变化对该节点的影响，判断原来的输入变化是被抵消还是被加强。`);
      note('sp rin', '在输入端列式',
        String.raw`$u_s,i_s$ 表示两种信号源，$R_s$ 为内阻。串联时 $u_i=u_{id}+u_f$，两电压沿回路相加。并联时 $i_i=i_{id}+i_f$，在分支点列电流方程。$R_i$ 是基本放大器输入电阻，$R_{if}$ 是接入反馈后由输入端看进去的电阻。`);
      note('ldV ldI', '短接的是哪两个点',
        String.raw`只在小信号图上把 $R_L$ 两端用红虚线相连。短路使 $u_o=0$，但短接线中的 $i_o$ 可以非零。若 $R_f$ 从输出端取电压，输出贡献消失。若 $R_f$ 仍串在回路中，取样电压 $u_f=i_oR_f$ 仍可存在。`);
      note('cfgVS ex42', '电压串联取样',
        String.raw`$u_i$ 接同相端，$R_f$ 与 $R_1$ 的中点接反相端，该点电压为 $u_f$。$R_L$ 和整个分压支路并联。忽略运放输入电流时，$u_f/R_1=(u_o-u_f)/R_f$，再用 $u_i\approx u_f$。`);
      note('cfgVP', '电压并联取样',
        String.raw`$i_s$ 是源电流，$R_s$ 是并联内阻。$i_i$ 取流入求和节点为正，$i_f$ 从该节点经 $R_f$ 指向输出。设反相端电位为 $u_n$，则 $i_f=(u_n-u_o)/R_f$。虚地时 $u_o\approx-i_iR_f$。`);
      note('cfgCS', '电流串联取样',
        String.raw`A 是运放输出脚，B 为负载下端，$u_o=u_A-u_B$。$i_o$ 沿 $R_L$ 向下，经 $R_f$ 流入地。若运放输入不取电流，$u_B=u_f=i_oR_f$，故 $i_o\approx u_i/R_f$。`);
      note('cfgCP ex44', '电流并联的三个节点',
        String.raw`N 是反相输入，A 是运放输出，B 是负载下端。$i_i$ 到达 N，$i_f$ 从 N 流向 B，$i_o$ 从 A 经 $R_L$ 指向 B，$i_R$ 从 B 指向地。两次核对分别是 $i_i\approx i_f$ 与 $i_o+i_f=i_R$。负载电压为 $u_A-u_B$。`);
      note('ex43', '差分级和射极跟随器',
        String.raw`$T_1,T_2$ 组成差分对，$I_1$ 是尾电流，$R_{c1},R_{c2}$ 接两个集电极。$u_i$ 取 $R_{b1}$ 之后的基极电位。$T_3$ 的发射极输出 $u_o$，$I_2$ 给输出级提供偏置。$R_f$ 和 $R_{b2}$ 取得 $u_f$，输入差为 $u_i-u_f$。`);
      note('ex45', '两个发射极各起什么作用',
        String.raw`$C_1,C_2$ 是输入、输出耦合电容。$C_3$ 只旁路 $R_{e2}$，使 $T_2$ 发射极交流接地。$R_f$ 从第二管集电极接回第一管发射极，$i_f$ 取向左。$R_{e1}$ 上的 $u_f$ 与基极输入相减。无圆点的交叉线互不连接。`);
      note('ex46 ex46n', '核对 E、C 点的电流',
        String.raw`$R_s$ 后的 $i_i$ 在第一管基极分成 $i_{b1}$ 和 $i_f$。$C_1,C_3$ 负责耦合，$C_2$ 旁路 $R_{e1}$。$R_f$ 左侧的线与 $R_{c1}$ 下方的线交叉，交点没有实心圆，互不相连。在 E 点，$i_{R_{e2}}$ 向下、$i_f$ 向右，两者合成 $i_o=i_{e2}$。从 PNP 管基极流出 $i_{b2}$ 后，$i_{c2}=i_{e2}-i_{b2}$。本题忽略 $i_{b2}$，故 E 下方的总电流 $i_o=i_{c2}=i_{R_{c2}}+i_L$。`);
      break;
    case 8:
      note('cls3', '导通角',
        String.raw`$i_C$ 是单管集电极电流，$I_{CQ}$ 是静态值，$\omega t$ 是相位。每行从 0 画到 $2\pi$。看电流曲线高于横轴的部分，横向长度占整个周期的几分之几，导通角就占 $360^\circ$ 的几分之几。`);
      note('aCir aCirN', '发射极的三股电流',
        String.raw`$u_I$ 为基极总电压，$u_i$ 为其中的交流分量。$i_C$ 流入集电极，$i_E$ 流出发射极。恒流源从 E 抽取 $I_{\rm BIAS}$，负载电流 $i_L=u_o/R_L$ 从 E 向右为正。电源端标的是相对地的电位。`);
      note('aWave', '电压与电流的零点',
        String.raw`$u_o$ 是 E 点对地电压。$i_C$ 包含直流和交流两部分，虚线对应 $I_{\rm BIAS}=1.85\,\mathrm A$。$u_o$ 过零时 $i_C$ 等于偏置电流，负峰时 $i_C$ 才降到零。`);
      note('oclQ oclP oclN', '正负电源和电流参考方向',
        String.raw`$T_1$ 是上方 NPN 管，$T_2$ 是下方 PNP 管，O 为公共发射极。$u_i$ 和 $u_o$ 都对地取值。$U_{CE1Q}$、$U_{CE2Q}$ 是静态时各自的集电极电位减发射极电位。$i_{C1}$ 流入上管，$i_{C2}$ 流出下管，$i_L$ 从 O 经 $R_L$ 流向地为正。`);
      note('oclWave', '从半波还原负载电流',
        String.raw`$\theta=\omega t$ 是三行共用的相位。上管电流 $i_{C1}$ 只在前半周为正，下管电流 $i_{C2}$ 只在后半周为正。按电路图的参考方向，$i_L\approx i_{C1}-i_{C2}$。`);
      note('oclLL', '上管的电压余量',
        String.raw`横轴 $u_{CE1}$ 为上管压降，纵轴 $i_{C1}$ 为上管集电极电流。灰线为不同基极电流下的输出特性。Q 为静态点，A 为饱和边界，两点横坐标之差就是最大输出峰值。`);
      note('pwrPlot pwrCases', '峰值和平均功率',
        String.raw`$U_{om}$ 是负载电压峰值。$P_o$ 为负载所得功率，$P_V$ 为两路电源的总功率，$P_T=P_V-P_o$ 为两管总管耗。这三个功率都按一个周期平均。对称电路中单管承担 $P_T/2$。`);
      note('xover xbias', '过零时的电压',
        String.raw`$u_i$ 是输入电压，$u_o$ 是负载电压，$\omega t$ 是相位。未加偏置时，$|u_i|\le 0.6\,\mathrm V$ 对应输出的零电平。两基极之间加入偏置可缩短这段时间。`);
      note('otlC otlN', '电位与电容极性',
        String.raw`$R_1$、$R_3$ 旁的黑箭头表示滑动端。$U_{B_1B_2}$ 取上基极电位减下基极电位。$VD_1$、$VD_2$ 是偏置二极管。C 为输入耦合电容，右侧基极直流电位较高。$C_L$ 为输出耦合电容，左侧 A 点直流电位较高，$U_{C_L}$ 取左减右。`);
      note('otlWave', '电容两端的电压',
        String.raw`$u_A$ 是电容左端对地电压，$u_o$ 是右端对地电压。两条曲线的瞬时值相减得到 $u_{C_L}$。上下两行纵轴零点不同，读数时按各自的刻度取值。`);
      break;
    case 9:
      note('readLP1', '一阶低通的实际读数',
        String.raw`$f$ 为信号频率，$|A|$ 为输出与输入的幅度比，通带增益是 2。横轴采用对数刻度，159 Hz 处为半功率点，十倍频处幅度比降到约 0.199。`);
      note('readLP2', '最平坦低通的半功率点',
        String.raw`$A_0$ 是直流增益，$f_c$ 为特征频率。$Q=1/\sqrt 2$ 时，$|A|=A_0/\sqrt{1+(f/f_c)^4}$。图中的虚线从 $f_c$ 对应的点读出 $A_0/\sqrt2$。`);
      note('readBS', '陷波频率与两侧边界',
        String.raw`纵轴 $|A|/A_0$ 是对通带增益的比值。中间的红点为陷波频率 $f_0$。两侧红点为下、上边界 $f_L,f_H$，满足 $f_Lf_H=f_0^2$ 和 $f_H-f_L=f_0/Q$。`);
      note('readLC', '谐振阻抗和带宽',
        String.raw`$|Z|$ 是回路阻抗的模。横轴以 MHz 为单位。高品质因数时，两侧的半功率频率满足 $|Z|=Z_0/\sqrt 2$，带宽约为 $f_0/Q$。`);
      note('phaseRC', '移相支路的节点',
        String.raw`$u_o$ 经三个电容传到 $u_f$，途中经过节点 1 和 2。三只电阻均为 $R$，最左一只通过虚地 N 返回。$R_f$ 将输出接回 N，决定反相增益。$U$ 表示相应小写电压的变换量。`);
      note('ftypes', '通带的位置',
        String.raw`纵轴 $|A|$ 是幅度增益，横轴 $\omega=2\pi f$ 是角频率。LPF、HPF、BPF、BEF、APF 分别是低通、高通、带通、带阻和全通。全通的幅度保持不变，相位仍可随频率变化。`);
      note('lp1C lp1B', '一阶低通的两部分',
        String.raw`$u_p$ 是 RC 网络输出，也是运放同相端电压。$R_f,R_1$ 决定同相增益 $A_0=1+R_f/R_1$。幅频图的横轴按 $\omega_c=1/(RC)$ 归一化，纵轴为 $20\lg|A/A_0|$。在 $\omega_c$ 处下降约 3 dB。`);
      note('lp2C hp2C lp2Q', '二阶网络的中间节点',
        String.raw`A 是输入侧两只串联元件的中点，$u_p$ 是同相输入。输出经上方元件回到 A，反相端的 $R_f,R_1$ 设定增益 $A_{uf}$。等值元件时 $Q=1/(3-A_{uf})$，$\omega_c=1/(RC)$ 是特征角频率。只有 $Q=1/\sqrt2$ 时它恰为半功率点。`);
      note('bpC bpQ', '带通的中心和宽度',
        String.raw`M 是输入电阻 R、接地电容 C、反馈电阻 $R_2$ 和串联电容 $C_1$ 的公共点。$u_p$ 取在 $R_3$ 上。$R_1,R_f$ 设定运放增益。$A_0$ 是中心频率处总增益，$Q=\omega_0/(\omega_H-\omega_L)$ 越大，通带越窄。`);
      note('bsC bsP', '双 T 网络的两个中点',
        String.raw`a 为两只电容的中点，b 为两只电阻的中点。$U_a,U_b,U_p$ 是相应节点对地电压的变换量。a 经 $R/2$ 接输出，b 经 $2C$ 接地。两路在 $\omega_0=1/(RC)$ 处抵消，$Q$ 越大，阻带越窄。`);
      note('oscBlk', '断环后如何判断相位',
        String.raw`1 是试加信号 $X_a$ 的位置，2 是返回信号 $X_f$ 的位置。放大器 A 输出 $X_o$，选频网络 F 送回 $X_f$。按相量计算 $X_f/X_a=AF$。起振需要同相且幅值比大于 1，稳态基波的幅值比回到 1。`);
      note('wienC wienF wienD wienN', '文氏桥的两个回路',
        String.raw`$Z_1$ 为串联 RC，$Z_2$ 为并联 RC。正反馈 $F_u=u_f/u_o=Z_2/(Z_1+Z_2)$，$\varphi_f$ 是反馈相移。$R_1,R_f$ 构成负反馈并设定放大倍数。$\omega_0=1/(RC)$ 时相移为零，幅度比为 $1/3$，放大倍数略大于 3 才能起振。`);
      note('lcTank lcZ', '谐振电流与阻抗',
        String.raw`电流源 $\dot I_s$ 向上注入，电容电流 $\dot I_C$ 和线圈电流 $\dot I_L$ 向下为正，按相量相加。R 表示线圈串联损耗。$Z=\dot U_o/\dot I_s$，$Z_0$ 表示谐振阻抗，$\varphi$ 是阻抗相角。相角为正呈感性，为负呈容性。`);
      note('tpL tpC', '三点式电路的公共端',
        String.raw`发射极 e 为交流地。以它为共同负端，基极 b 的电压为反馈 $u_f$，集电极 c 的电压为输出 $u_o$。橙色括号表示两者瞬时变化相反。下标 1 表示 c 到 e 这一段，下标 2 表示 b 到 e 这一段。M 表示两段线圈的互感。`);
      note('xtalEq xtalX', '晶体的两种谐振',
        String.raw`$C_0$ 是电极静电容。串联支路的 L、C、R 分别代表等效惯性、弹性和损耗。$X$ 为等效电抗。忽略损耗时，$\omega_s$ 对应串联支路电抗为零，$\omega_p$ 对应并联谐振，两者之间 $X>0$，晶体呈感性。`);
      break;
    case 10:
      note('blocks', '从交流到稳定直流',
        String.raw`$u_1$ 是变压器原边电压，$u_2$ 是副边电压，$u_R$ 是整流后电压，$u_F$ 是滤波后的电压，$u_o$ 是稳压输出。下方波形从左至右按相同的时间方向读取。`);
      note('hwC hwW', '半波整流的量值',
        String.raw`Tr 是变压器，$u_2$ 是瞬时副边电压，$U_2$ 是其有效值。二极管 D 与 $R_L$ 串联，$i_D=i_L$。$u_L$ 上正下负，理想时只保留正半波。虚线 $U_L$ 表示一个整周期的平均值。`);
      note('fwC', '中心抽头的参考端',
        String.raw`两段副边都以 O 为负参考端，$u_{2a}$ 与 $u_{2b}$ 瞬时符号相反。$U_2$ 表示每半绕组的有效值。$D_1,D_2$ 交替向负载供电，$i_L$ 通过 $R_L$ 后回到 O。无圆点的交叉处不相连。`);
      note('brC brW', '桥的交流端和直流端',
        String.raw`Tr 的副边跨接 a、b，$u_2=u_a-u_b$。$i_1$ 是 $D_1$ 的支路电流。a 为正时 $D_1,D_3$ 导通，b 为正时 $D_2,D_4$ 导通。$i_L$ 都从直流正端流入负载。忽略导通压降，$u_L=|u_2|$。`);
      note('cfC cfPlot', '电容何时充电',
        String.raw`菱形内的二极管表示整座桥，a、b 为交流端。$i_d$ 是桥的直流侧电流，$i_C$ 取流入电容正极为正，$i_L$ 流入负载。$T$ 是交流电源周期，$R_LC$ 是放电时间常数。虚线为整流电压，实线为滤波后负载电压。`);
      note('serC serN', '稳压器怎样取样',
        String.raw`$U_I,U_O$ 是输入和输出直流电压。R 为稳压管 $D_Z$ 限流，$U_{\rm REF}$ 接同相端。$R_1,R_P,R_2$ 串联，滑片电压 $U_F$ 接反相端。箭头表示滑片位置。调整管 T 控制输出，正常稳压时 $U_F\approx U_{\rm REF}$。`);
      note('lm317 ex7812', '抬高公共端后的电压',
        String.raw`输入、输出均对下方公共线测量。$I_1$ 经 $R_1$ 流入分压点，调整端电流 $I_{\rm adj}$ 或公共端电流 $I_W$ 从芯片流出，$I_2$ 经 $R_2$ 到地。先按节点电流求 $I_2$，再把下臂电压加到芯片的基准电压上，最后验算输入输出压差。`);
      break;
  }
})();
