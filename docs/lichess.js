// Aufgaben von https://database.lichess.org/ (CC0), ausgewählt mit werkzeuge/lichess-auswahl.py
// Kennung,FEN,Züge (der erste ist der des Gegners),Wertung,Themen
window.LICHESS = `
A4XPK,2k5/1pp1qp2/p2r1r2/4p1Qp/1P1pPP2/P2P3P/2P3P1/R4RK1 w - - 1 23,f4e5 f6f1 a1f1 e7g5,809,ab en
2nJei,7k/6pp/8/1pp1B3/4q3/4nBPQ/1P3PKP/r7 w - - 5 31,f2e3 e4c2 f3e2 c2e2,868,en mt
EJGj5,1r4k1/3qQppp/1p1P4/p7/8/5P2/1P4PP/3R2K1 b - - 1 30,d7e7 d6e7 b8e8 d1d8 f7f6 d8e8,889,en fe
3K2TO,8/8/8/4R3/7k/4K3/8/6r1 w - - 2 63,e5e8 g1e1 e3d4 e1e8,816,en sp
FcQC7,r3r1k1/ppp2ppp/3p4/2q1n3/4P3/3B3b/PBPQ1PPP/R4RK1 w - - 2 16,g2h3 e5f3 g1g2 f3d2,863,ga
DKst0,5rk1/4R1pp/p1pN2p1/4P3/1PPn4/8/P5PP/6K1 w - - 5 30,e7a7 d4e2 g1h1 f8f1,842,en gr mt
BKtiw,Q3qrk1/2p2p1p/p3bnp1/1p6/8/7P/PPB2PP1/4RK1R w - - 2 20,a8a6 e6c4 f1g1 e8e1,896,ab al
41upS,2Q2b1k/p1R4p/1p1q2p1/5p2/1P2p3/P3B2P/5PP1/3r1NK1 w - - 14 33,c8b7 d1f1 g1f1 d6d1,831,al mt op
3apgJ,8/8/2R1k3/p2r1p2/1p3P2/1P2K3/P7/8 b - - 1 42,d5d6 c6d6 e6d6 e3d4,853,en ve
J94py,4r1k1/ppp1rppp/2n4q/8/3P4/PP2P1P1/4PKNP/R1Q2R2 b - - 2 22,h6h2 f1h1 h2h1 c1h1,887,ge
FE3M3,rnbk3r/pp1p1Bpp/2pQ4/4p1N1/4q3/8/P1P2PPP/R4K1R b - - 0 14,e4d4 g5e6,897,fe mt
LlA0w,7r/1kp2p2/1p1r4/3p1p2/3P1P1p/R3P1pP/6P1/R5K1 b - - 1 29,d6c6 a3a7 b7c8 a7a8 c8d7 a8h8,830,en sp
Gn2ul,r4b1r/1pk2Npp/p2p1p2/8/5B2/2N5/PP3qPP/R2K3R b - - 0 21,f2f4 c3d5 c7d7 d5f4,861,ga
200x4,6k1/1N4pp/p1N1p3/1p6/3r4/r2P3P/Pn4P1/5R1K b - - 4 28,d4d3 c6e7 g8h8 f1f8,885,en gr mt
6PpOX,1rr3k1/p4ppp/4p3/2P2b2/3Q3P/Pq6/1P2BPP1/K2R3R b - - 1 23,c8c5 d4d8 b8d8 d1d8,860,gr mt op
3zJum,6k1/2Q5/p1p1r3/P4p1q/3P1B2/6Pp/2R4P/6K1 w - - 2 39,c7c8 e6e8 c8e8 h5e8,870,en ve
0Svhq,k4r1r/1pn5/p1p5/2Pp1q2/PP1PpP2/1QB3pP/1R4P1/1K3R2 w - - 1 36,c3d2 e4e3 b1a1 e3d2,896,ab
IFWOp,1r4rk/3q2pp/p4n2/2p2P2/1p1p1N2/1P1P3Q/1PPK3P/5RR1 b - - 3 35,b8e8 f4g6,860,fe mt
LwGMf,6nr/3k4/1R3p1p/4p2P/2Pp2pB/b7/4NPP1/6K1 b - - 1 27,h8h7 b6b7 d7e8 b7h7,870,en sp
6VBFb,6k1/6p1/1p1r4/1B4p1/1P6/5P2/P1rp1KPP/3R4 b - - 1 34,c2a2 b5c4 g8f8 c4a2,866,en ga
2S8zs,r4rk1/p4pRp/3bpn2/3pR3/3Q3P/2N5/Pq3PP1/6K1 b - - 0 23,g8g7 e5g5 g7h6 d4f6,896,ab al mt
1BT3L,rnb3k1/pp1p2bp/3qN1p1/1P1Q4/2P1P2P/5R2/6P1/5R1K b - - 0 23,d6d5 f3f8 g7f8 f1f8,854,mt op
JFlAI,2r3k1/pp1bppb1/q2p4/3N2Q1/4P3/1N5P/PPr3P1/1K1R3R w - - 0 22,d5e7 g8f8 g5g7 f8g7,893,ve
FMvJm,4k2r/pp3ppp/2r1p3/2bpPn2/5P1q/2P2N2/PP4PP/R1BQ1RK1 w k - 4 14,g1h1 f5g3,869,fe mt
9JLpp,8/4r1p1/2p5/5k1p/3P4/1K6/5R2/8 b - - 1 43,f5e4 f2e2 e4d4 e2e7,867,en sp
Ffvrr,3R4/1pp1k1p1/pq6/7p/8/1B1Q2P1/PPP4P/3n2K1 w - - 10 28,g1h1 d1f2 h1g2 f2d3,815,en ga
0WZdh,r3k2r/pR2ppb1/3p1Bpp/8/4P3/2q5/P3QPP1/5RK1 b kq - 0 20,c3f6 e2b5 e8f8 b7b8 a8b8 b5b8,872,gr mt
68JKO,8/2kp4/1Rb3pp/2p5/2K2P1P/6P1/8/8 w - - 1 40,c4c5 d7d6 c5b4 c7b6,806,al en
7N0EN,5rk1/Q4ppp/3p3q/4p3/8/3P2Pb/PPr1BR1P/R5K1 b - - 0 19,f8c8 a7f7 g8h8 f7f8 c8f8 f2f8,882,gr mt op
Ji9m8,rnb1k2r/pppq2pp/3b4/3p1pB1/3P4/1Q3N2/PP2PPPP/R3KB1R w KQkq - 0 9,b3d5 d6b4 e1d1 d7d5,875,ab
7b4oj,8/p4k1p/1pn3p1/8/6P1/1P2bP2/P5KP/R7 b - - 2 31,f7e6 a1e1 e6d6 e1e3,849,en fe
GYlXN,3B4/p2kP3/1p6/2p2N2/2P3K1/8/Pr6/8 w - - 0 35,f5g7 b2g2 g4f5 g2g7 e7e8q d7e8,889,en sp
4niwI,4r3/3k4/R5p1/p7/Pp1pP3/nP1N4/1K4P1/8 b - - 0 41,e8e4 d3c5 d7c7 c5e4,829,en ga
HrusO,8/5p1k/4p1pp/P2pq3/3r4/1P3P1P/1Q4P1/1R5K w - - 3 37,b3b4 d4d1 b1d1 e5b2,862,ab al en
DBdCK,rn4k1/ppq3pp/3b1n2/3p2N1/6b1/2N1Q3/PPP2PPP/R3RK2 b - - 6 16,d6h2 e3e8 f6e8 e1e8,872,mt op
Fzyxo,8/1pR1rrk1/p2P2p1/5pP1/1P2p3/8/7P/2R3K1 b - - 0 35,e7d7 c7d7 f7d7 c1c7,890,en fe
M69AK,8/1R4p1/5p1p/3kp3/6PP/4KP2/8/3r4 b - - 13 52,g7g6 b7d7 d5e6 d7d1,888,en sp
K4p3G,8/6k1/4n2p/6b1/4B2P/7K/8/8 w - - 0 58,h4g5 e6g5 h3h2 g5e4,881,en ga
7DNot,4b1k1/1p4p1/7p/3p1p2/P2q4/1P1P2N1/3Q1PPP/6K1 w - - 0 26,g3f5 d4a1 d2c1 a1c1,860,en gr mt
D0lIz,rn2k2r/1bq2ppp/pp1bp3/3p4/2pP2n1/2P1PN2/PPQN1PPP/R1B1RBK1 w kq - 6 12,h2h3 d6h2 g1h1 g4f2,847,al mt
F8NkT,rnbq1rk1/4bpp1/2p1p2p/p7/1p1PN3/2PQ4/PPB1NPPP/R4RK1 b - - 1 15,c8a6 e4f6 e7f6 d3h7,811,mt op
Ifph7,2rq3Q/7R/p2pk1p1/1pp3b1/4PrP1/2N5/PPP5/2K2R2 w - - 7 24,h8d8 f4f1,895,ab mt
GJZnc,6r1/6PP/8/8/3k4/5K2/2p2P2/8 b - - 0 61,g8g7 h7h8q c2c1q h8g7,865,en fe
DBa3l,R7/8/6k1/6r1/5K2/8/8/8 b - - 13 57,g6h5 a8h8 h5g6 h8g8 g6f7 g8g5,847,al en sp
J6aIs,8/P1k5/1N5p/4p1p1/2K3P1/7P/8/1q6 b - - 2 59,b1b6 a7a8n c7b7 a8b6,802,en ga
2lbYi,7k/pp3qpp/2p4r/2Pp1R2/1P1Pp3/P5QP/6P1/R6K b - - 0 43,f7f5 g3b8 f5c8 b8c8,865,en gr mt
ARBMJ,2r3k1/p1r2ppp/1q2p3/3p4/2P5/1P1Q3P/P4PP1/3RR1K1 b - - 0 24,d5c4 d3d8 c8d8 d1d8,832,en gr mt op
AXVd0,5rk1/ppp2ppp/5q2/5b2/1PPrp3/2QP1B1P/P4PP1/R2R2K1 w - - 0 18,d3e4 d4d1 a1d1 f6c3,829,ab
AKldS,8/1bq1kppB/4p3/1p1pN3/p2P1P2/2r5/5RPP/3Q2K1 w - - 1 26,f4f5 c3c1 f2f1 c1d1,885,fe
IvLxI,r3kb1r/pQ1b1p1p/5n1q/3p2p1/3Pp3/PpP1PPPP/1P6/1NKR2NR b kq - 1 19,f8d6 b7a8 e8e7 a8h8,887,sp
HcK1s,r1b1r1k1/1pQpNppp/p5q1/4p3/3nP3/3B4/PPP2PPP/R4RK1 b - - 3 15,e8e7 c7d8 e7e8 d8e8,847,ga mt
8KoUz,3r2k1/p5p1/1p1pP2p/5p1B/7P/1Q4PK/1P3q2/8 b - - 0 40,g8f8 e6e7 f8e7 b3f7,889,al en mt
H527h,5r2/ppp1n2k/3P2pp/2P1B3/4B3/P2Q4/3PbqPP/R6K w - - 1 25,d6e7 f2f1 a1f1 f8f1,891,gr mt op
BcoIc,r4rk1/5pp1/p1p1b2p/3p4/8/1PqB1Q2/P4PPP/R3R1K1 b - - 1 18,c6c5 d3h7 g8h7 f3c3,861,ab
3h46Y,5rk1/7p/1p2p3/p2nB3/3P2p1/P3P3/1P1R1PP1/5K2 w - - 1 33,d2c2 d5e3 f1e2 e3c2,887,en fe
MfObG,6r1/p3k3/1p6/6r1/5N2/2Pb4/PP3PP1/R5K1 w - - 2 34,f4d3 g5g2 g1f1 g2g1 f1e2 g1a1,872,en sp
A3q68,r3k2r/ppp1bppp/5n2/1N2p3/8/8/PPP2PPP/R1BR2K1 b kq - 3 13,c7c6 b5c7 e8f8 c7a8,848,ga
7ZLTR,1RN2bk1/p4ppp/4p3/8/8/1K6/7r/8 b - - 1 30,a7a5 c8e7 g8h8 b8f8,895,ab al en fe gr mt
BaFkz,1r4k1/2p2ppp/1q1p4/4b3/p1Q5/1P4P1/1PP4P/1K1R1R2 b - - 1 27,a4b3 c4f7 g8h8 f7f8 b8f8 f1f8,808,en gr mt op
C11vi,3kr3/3r4/1R6/3p1pR1/1ppP1Pp1/4P3/PP3K2/8 b - - 0 46,e8h8 b6b8 d8c7 b8h8,899,en sp
5M5Eb,r1b2kr1/pp1N1p2/1q2p3/2N2n1p/3Q1P2/6PP/PP3K2/2R4R b - - 14 27,c8d7 c5d7 f8e7 d7b6,874,ga
0cH1W,2k5/ppp5/8/2P5/3P2q1/B1P1pp2/P3R1PP/R4K2 w - - 0 26,g2f3 g4f3 f1g1 f3e2,869,al en
6ihX0,r2r2k1/5ppp/1q2p3/ppp1P2Q/4P3/8/PPP3PP/R4R1K b - - 2 17,d8d4 h5f7 g8h8 f7f8 a8f8 f1f8,888,en gr mt op
9v9dZ,2r4r/np1bkp1p/4p2p/pP1pP3/Pb1P4/2NK1N2/5PPP/2R2B1R b - - 3 17,c8c7 c3d5 e6d5 c1c7,889,ab
JNPDj,4r3/pppq3k/3pNr1p/3P4/1P6/P4PpQ/6P1/R5K1 b - - 0 29,d7f7 e6g5 h7g8 g5f7,830,en fe
0adqc,8/1p6/p1p1k3/5p2/P1PPpB1p/bP2K1PP/8/8 w - - 1 38,g3g4 a3c1 e3e2 c1f4,862,al en sp
DPE5b,r2qk2r/ppp2ppp/2p1N3/4p3/4P1n1/3P4/PPPN1bPP/R1BQK2R w KQkq - 0 9,e1f1 g4e3 f1f2 e3d1,893,ga
3uVpS,2rq2kr/5ppp/p3bB2/1p1p4/8/2QB4/PPP2PPP/R3R1K1 b - - 0 18,d8f6 c3c8 e6c8 e1e8,897,mt op
I9r0p,6R1/1P2pr2/8/2b2k2/2P5/1P2pb2/7B/4R1K1 w - - 0 40,b7b8q e3e2,864,ab mt
DL9S7,1Q6/pb2rppk/1p5p/2p5/5P2/8/PP4qP/6RK w - - 0 29,g1g2 e7e1,852,en fe mt
4Bc2S,8/5b1p/5rk1/1Q6/4K3/8/8/8 w - - 1 47,b5e2 f6e6 e4f3 e6e2,885,en sp
55y4T,6k1/p5bp/1p4p1/8/3P4/1P3N2/1r3PKP/5B2 b - - 0 33,b2b3 f1c4 g8f8 c4b3,831,en ga
Hz4oD,3r1k2/1p3pp1/8/p1PP3p/5p2/P2R1P2/1P4rP/2K1R3 w - - 1 27,d3d2 g2d2 c1d2 d8d5,874,al en
7UK8X,r4r1k/2p4p/p1Q4p/4b3/7q/8/PP3PPP/R3R1K1 w - - 0 22,e1e5 h4f2 g1h1 f2f1 a1f1 f8f1,874,en gr mt op
2xsfq,2kr3r/ppp2pp1/4p1qp/2Np2bN/3P4/1PP1PP2/P2nK1Q1/R6R w - - 0 22,e2d2 g5e3 d2e3 g6g2,818,ab
FS13T,2kr3r/1pp2pp1/p6p/2b1p3/4P3/2P5/PP1N1RPP/R1B3K1 w - - 1 16,d2f3 d8d1 f3e1 d1e1,899,fe mt
HmWz3,1q5r/1N1k4/2p1pbp1/p1Pp4/3P2B1/8/P2Q1PPP/5RK1 w - - 2 27,f1b1 b8h2 g1f1 h2h1 f1e2 h1b1,856,sp
DnEkc,1R6/p5k1/1p1p4/3Rn1p1/1P6/8/PKP5/7r w - - 0 37,d5d6 e5c4 b2c3 c4d6,879,en ga
3tVpg,8/8/2p1n3/1p1p2k1/pP1P3p/3PK2P/P7/6N1 b - - 5 47,e6f4 g1f3 g5f5 f3h4 f5g5 h4f3,865,al en
125Zx,r2qr1k1/p4ppp/2Q5/8/6n1/2N5/PP3PPK/R1BR4 w - - 0 18,h2g1 d8d1 c3d1 e8e1,840,mt op
8jseO,5r1k/p3b1pp/1q6/1bp2p2/2Q5/2B2P2/PPP3PP/R3R1K1 w - - 9 31,c4b3 c5c4 g1h1 c4b3,857,ab
EnZCM,4r2b/p1p2k2/1pb1pp2/5qp1/2PPN3/3Q1NP1/PP4P1/1K2R3 w - - 0 24,e1f1 c6e4 d3e4 f5e4,877,fe
BeZIF,8/1R5p/7p/3p4/3kp1B1/4b3/2r2PK1/8 b - - 0 51,d4c5 b7c7 c5d6 c7c2,858,en sp
CILrH,r2q1rk1/ppp2ppp/8/4Pb2/3n1B2/P1QB4/1PP2PPP/2KR3R w - - 2 14,d3f5 d4e2 c1b1 e2c3,855,ga
2aGuk,1r4k1/2p2pp1/4p2p/6q1/3Q4/N7/P1P2PPP/1r3RK1 w - - 0 25,f1b1 b8b1 a3b1 g5c1 d4d1 c1d1,875,en ga gr mt
IMYfc,8/p6p/2p5/3p2p1/8/2kpKPPP/PR6/8 w - - 0 33,b2d2 d5d4 e3e4 c3d2,859,al en
A3T26,4n1k1/3q2p1/p2Pr1pp/1p1Q4/8/5P1P/PPP3P1/3R3K b - - 0 29,g8h7 d5e6 d7e6 d6d7 e8f6 d7d8q,877,en op
48KBR,r1b2rk1/2q2ppp/p3p2n/1p1p4/8/2PB3Q/P1P2PPP/3RR1K1 b - - 0 21,c7c3 d3h7 g8h7 h3c3,889,ab
ER0e7,r1bqk2r/p2pbppp/1p2p3/4P3/5P2/4Q1P1/PPP3BP/RN3RK1 w kq - 0 14,g2a8 e7c5 e3c5 b6c5,879,fe
AWZlb,Q7/4b1rp/4P3/1pk5/8/2P5/Pq4PP/6RK b - - 6 41,b2c3 a8c8 c5b6 c8c3,892,en sp
9UZVd,rqb1kb1r/p2p1ppp/3N4/2ppP3/1p6/8/PPPPQPPP/R1B1K2R b KQkq - 1 13,f8d6 e5d6 e8f8 e2e7 f8g8 e7d8,858,ab gr mt
5TPAq,r1b2rk1/2p2p1p/3pq1p1/2p5/2PbPP2/1PN2BP1/P1Q3KP/4RR2 w - - 3 23,e1e2 e6h3 g2h1 h3f1,888,al mt
3cmep,r4rk1/1pqNbppp/p1n1p3/8/8/2P5/PPQNBPPP/R4nK1 w - - 0 17,d7f8 c7h2 g1f1 h2h1,888,mt op
26jP2,3r2k1/1p4pp/2pbp2r/p6P/4N3/P2PP3/1P4R1/2KR4 b - - 6 25,h6h5 e4f6 g8h8 f6h5,882,en fe
11VJQ,8/r6p/3pk3/2p1p1p1/p5P1/2P3K1/1P6/7R b - - 3 49,d6d5 h1h6 e6d7 h6h7 d7c6 h7a7,866,en sp
5XMZ4,r3kbnr/pp3ppb/2n1p2p/qB1N3P/3P2P1/5N2/PPPB1P2/R2QK2R b KQkq - 0 12,a5b5 d5c7 e8d7 c7b5,880,ga
8lAeX,r5k1/R4ppp/3Rp3/3bP3/1P6/pn6/5PPP/7K b - - 1 33,a3a2 a7a8 d5a8 d6d8,899,en gr mt
9zqKK,r4rk1/1p2n1bp/pqn1R1p1/3p2B1/8/2P5/PP3PPP/RN1Q1BK1 w - - 1 17,g5e7 b6f2 g1h1 f2f1 d1f1 f8f1,816,al gr mt
0VEYH,3r4/p2rk3/1p2p2p/5p2/2PPKP1P/1P6/3R4/3R4 w - - 0 34,e4e5 d7d5 c4d5 d8d5,896,en mt op
HcqdF,4r1k1/ppqr1ppp/8/3Pb1B1/8/1Q6/PP3PP1/R2R1K2 b - - 7 21,f7f6 d5d6 g8h8 d6c7,848,ab
DuEh0,r4Q1k/6pn/p2p2p1/8/7Q/2q1B3/P6P/5RK1 b - - 0 31,a8f8 f1f8,864,en fe mt
D89Q4,r7/2p3p1/4pp1p/Pk1p4/2bP2P1/4PP1P/3K4/1R6 b - - 9 28,b5a5 b1a1 a5b5 a1a8,847,en sp
5I1mw,2r1r3/1p2qpk1/p5pp/3pP3/2n2PP1/PQPBP3/1P6/2K1R2R w - - 1 26,c1b1 c4d2 b1c2 d2b3,807,ga
5vO7l,6k1/ppp2ppp/8/3Pr3/2n5/P1N3NP/1PP2P2/3R1K2 w - - 0 26,d1e1 c4d2 f1g2 e5e1,896,al en
BQmYN,5rk1/ppR2pp1/5q1p/P2Pp2r/1P1bP3/3N1P2/4Q1PP/5R1K w - - 1 25,c7b7 h5h2 h1h2 f6h4,895,al mt op
JlKaS,6rk/ppp1n2p/4r1qp/b2pp3/6R1/2PPN2Q/P4PPP/5RK1 b - - 1 24,g6d3 g4g8 e7g8 h3e6,890,ab
4N6z2,8/1b3p1p/p5pk/1p1r4/8/8/6Q1/4R2K w - - 6 60,g2h2 d5h5 h1g1 h5h2,867,ab en fe
G1MMD,2r5/p7/2p2p2/1p3k1B/3P4/2P2K2/PP6/8 b - - 2 31,c6c5 h5g4 f5g5 g4c8,860,en sp
KWWxR,5nk1/ppqb4/2p3pp/4r2n/1P2P3/P1N5/4QBP1/4RR1K w - - 0 30,f2c5 h5g3 h1g1 g3e2,875,ga
IMAYW,6k1/pb3ppp/1p2p3/2p1Q3/8/2P2P1P/qP4P1/3N2K1 b - - 1 32,a2d5 e5b8 b7c8 b8c8 d5d8 c8d8,824,en gr mt
1Nmj5,4br1k/1p4pp/2pqB3/5P2/7R/8/5QKP/8 b - - 5 37,c6c5 h4h7 h8h7 f2h4 e8h5 h4h5,887,al en mt op
74Nar,8/1R4pk/5p1p/1p1Np3/1P1n2r1/8/5P1P/5K2 b - - 5 40,d4c2 d5f6 h7g6 f6g4,897,en fe
1hjue,3r4/8/p5pp/1p1k4/8/2R2P1P/P5K1/8 b - - 0 42,b5b4 c3d3 d5c4 d3d8,859,en sp
7JcDz,8/3R4/1b6/1P2k3/P1K1n1P1/8/8/8 w - - 1 48,d7b7 e4d6 c4d3 d6b7,855,en ga
9P7Sn,6k1/6pp/2N1p2r/3p4/3P1p2/1r2PR1P/4K1P1/8 b - - 1 33,f4e3 c6e7 g8h8 f3f8,875,en gr mt
GMg0C,r1bqk2r/3nb2p/p1n1pppB/1pppP3/3P3P/2PQ1N2/PPB2PP1/RN3RK1 b kq - 0 12,f6e5 d3g6 h7g6 c2g6,894,mt op
2gFzC,1nkr2r1/1bp1qp2/pR2p2p/n3P1p1/P1B5/4B1Q1/3N1PPP/2R3K1 b - - 0 28,c7b6 c4e6,858,ab mt
IUlU4,2rqkb1r/2pbn2p/p5Q1/1p2R3/8/2P5/PPB2PPP/RNB3K1 b k - 0 16,h7g6 c2g6,841,fe mt
7QfWG,1r2k2r/p2b1ppp/4p3/q2pP3/1n6/1PQ2N2/P2N1PPP/2R2RK1 b k - 5 17,b8c8 c3c8 d7c8 c1c8 e8e7 c8h8,886,sp
3OYo2,r1b2rk1/p1p2pp1/1b4qp/3Np3/4P3/3B4/PPQ2PPP/4RRK1 b - - 3 21,c8h3 d5e7 g8h7 e7g6,877,ga
AevT4,rqbr2k1/p4ppp/1p1bpn2/1N6/2P2Q2/4P3/PP2BPPP/3R1RK1 b - - 1 15,d6f4 d1d8 f6e8 d8e8,876,gr mt
HJBC5,2r3k1/4bppp/4p1n1/q2p4/B2P4/1Pn1PNB1/5PPP/1R3QK1 w - - 3 24,b1c1 c3e2 f1e2 c8c1,880,ab al
2mK1K,3rr1k1/p4pbp/2B3p1/3b4/Q2Pq3/6B1/P2R1PPP/R5K1 w - - 1 28,c6d5 e4e1 a1e1 e8e1,891,gr mt op
LlM4F,3r4/p3k2p/3qb3/2p3p1/8/1P2N3/P1P1QPPP/6K1 b - - 3 27,h7h6 e3f5 e7f6 f5d6,871,en fe
FyZQ7,1r6/4k3/1P3p1p/2P2P2/2K1B3/5P2/7r/3R4 w - - 3 57,c4d5 b8d8 d5c6 d8d1,850,en sp
CjaZe,r1bq3r/p2nbkpp/2p2n2/1p2p1N1/3PP3/2N5/PPP3PP/R1BQK2R b KQ - 1 10,f7f8 g5e6 f8f7 e6d8,897,ga
EoFA5,8/8/R5kp/3q2p1/8/6PP/5P1K/8 b - - 3 41,g6h5 g3g4 h5h4 a6h6,880,al en mt
2ZV00,7k/pbq2Bpp/1p1n1n2/8/8/8/PPP1QPPP/4R1K1 b - - 0 23,d6f7 e2e8 f6g8 e8g8 h8g8 e1e8,891,al en gr mt op
GZUra,r1b1k2r/pp1p1ppp/2n5/q1b1P3/8/2P2N2/P2Q1PPP/RNB2RK1 w kq - 2 13,d2d5 c5f2 f1f2 a5d5,898,ab
BW414,r4rk1/1p1q1pp1/p1p4p/3n4/3PN3/6Q1/PP3PPP/2R1R1K1 b - - 9 22,d5b4 e4f6 g8h8 f6d7,877,fe
3QNQN,r4rk1/p3pp1p/n5pP/2qPNP2/1pQ5/8/P4P2/B3K2R w K - 0 21,c4a6 c5c1 e1e2 c1h1,881,ga sp
KnZxB,3r3k/1Q4pp/pp6/2p1p1q1/2n5/PP6/1B3PPP/2R3K1 w - - 0 25,b3c4 g5c1 b2c1 d8d1,879,en gr mt op
KnQDG,r4rk1/p2n1Rpp/2p5/4q3/2Bp4/PP6/2P1Q1PP/5RK1 b - - 0 22,e5e2 f7f8,882,ab mt
AZt8d,5r2/R2r2pb/1kp4p/6bP/6P1/8/1PPNR3/2K5 w - - 0 28,a7d7 f8f1 e2e1 f1e1,874,en fe mt
0QLLL,5R2/8/8/8/6rk/5K2/8/8 b - - 24 73,g4g1 f8h8 h4g5 h8g8 g5f6 g8g1,893,en sp
AfsIB,r1bqk1nr/pp3p1p/2n1p1p1/3pP3/3P2Q1/5N2/P1P2PPP/R1B1KB1R w KQkq - 1 9,f1b5 d8a5 f3d2 a5b5,882,ga
8NRQ1,r1b1kbnr/1p1p3p/p1q2pp1/1NpQ4/2B1P3/8/PPPP2PP/R1B2RK1 b kq - 1 11,a6b5 d5f7 e8d8 f7f8,887,al
4WunJ,5r1k/8/3p3p/2p3p1/2P1Q3/1P3B2/P2q2PP/4R2K w - - 0 34,e1d1 d2d1 f3d1 f8f1,893,en gr mt op
8Fh4P,rn3rk1/1pp3pp/p2PR1b1/6B1/1qBPn3/1P3Q2/P1P2PPP/R5K1 b - - 0 17,f8f3 e6e8,892,ab mt
Eg7ty,3r2rk/ppp2p1p/3q1p2/3Pn3/8/7B/PP2QPPP/2RR2K1 w - - 11 21,e2f1 e5f3 g1h1 d6h2,877,ab fe mt
43RQr,rnb1k2r/pp2n1pp/2p1p3/4qp2/4B3/2PQB3/P1P2PPP/2KR2NR b kq - 1 11,e5e4 d3d8 e8f7 d8h8,872,sp
CnnMn,6k1/5p1p/2N3p1/8/1P3P2/4Pn2/r4P1P/1R3K2 w - - 2 40,b4b5 f3d2 f1g2 d2b1,815,en ga
EcvVd,8/pb2R2p/1p4pk/2p5/5KP1/P1P2p2/1P3q2/8 b - - 1 49,b7c6 g4g5 h6h5 e7h7,899,al en mt
IXqrY,2r2rk1/p4q1p/b1n1R1p1/PN1Q4/1P6/2P5/5PPP/R5K1 w - - 1 25,b5d6 f7f2 g1h1 f2f1 a1f1 f8f1,819,gr mt op
6InNf,2r1r1k1/5pbp/pq2p1p1/2pP4/2P2P2/P3Q2P/5BP1/2R1R1K1 w - - 0 31,f2h4 g7d4 h4f2 d4e3,880,fe
JPsaT,8/1p1R3R/5p2/p1q2k2/P7/8/KP6/8 b - - 0 55,b7b6 h7h5 f5e6 h5c5,881,en sp
LouoJ,5rk1/5pp1/3p3p/8/P2P4/r1P2Q2/1q4P1/R1R3K1 w - - 1 37,a1a3 b2c1 g1h2 c1a3,880,en ga
CcowP,6k1/p5pp/1p3r2/2rp4/8/7P/PKP1Q1P1/8 b - - 4 29,c5c6 e2e8 f6f8 e8c6,824,al en
A1oZG,r1b2rk1/1pb2ppp/p1n3q1/2B5/1P6/P4N2/5PPP/RN1QR1K1 b - - 0 17,f8d8 d1d8 c6d8 e1e8,879,gr mt op
7i1ln,r4rk1/p1p2ppp/1p4q1/4b3/2Q1N3/P4nP1/1P3PK1/R1B2R2 b - - 3 24,g6g4 e4f6 e5f6 c4g4,882,ab
GAupx,r2q1rk1/ppp5/3pp2p/6p1/3bPp2/2NP1P1P/PPPQ2P1/R3K2R w KQ - 0 16,e1c1 d4e3 d2e3 f4e3,883,fe
0V4IF,8/pp6/4nk2/7R/7P/8/r2K1P2/6R1 w - - 5 46,d2e1 a2a1 e1e2 a1g1,802,en sp
36xRo,6k1/5pp1/4n2p/p3B2P/3pK3/2b5/5PP1/R7 w - - 6 41,a1a4 e6c5 e4d5 c5a4,895,en ga
CqFwm,8/8/2R4p/P5pk/8/r6P/6PK/8 b - - 6 40,a3a5 g2g4 h5h4 c6h6,872,al en mt
HNufA,N2R4/1pB2ppk/p3r2p/8/1P3Q2/P4p2/4qP1P/2R3K1 w - - 3 32,f4f7 e2e1 c1e1 e6e1,862,mt op
7ebWm,rn1q1rk1/1pp2bb1/p2p1pQR/3N2p1/2BPP3/5NP1/PPP3P1/2KR4 b - - 0 17,f7g6 d5e7,855,ab mt
AfXHl,r3k1nr/pp1q1ppp/8/8/1b2p3/2N5/PP1B1PPP/R3KBNR b KQkq - 1 11,g8f6 f1b5 d7b5 c3b5 b4d2 e1d2,877,fe
7Odvh,8/2k5/8/2p5/3p3q/P7/1P2R1P1/3RK3 w - - 8 53,e1f1 h4h1 f1f2 h1d1,819,en sp
IVPQY,8/3r4/2p3p1/2B4p/K1B2p1P/P4k2/5P2/8 b - - 1 43,f3g4 c4e6 g4h4 e6d7,888,en ga
0YxTN,5r2/p2k4/4p1Bp/1pR1P3/3n4/1P6/P5PP/6K1 w - - 1 30,g6e4 d4e2 g1h1 f8f1,838,en gr mt
LK1yz,r1b1kbnr/pppp1ppp/2n5/8/2B1Pp1q/5QP1/PPPP3P/RNB1K1NR b KQkq - 0 5,f4g3 f3f7 e8d8 f7f8,889,al mt
82Mqc,1k1r2nr/ppQ2pbp/6p1/3qn3/5B2/5P1B/PP5P/2R1K2R b K - 1 19,b8a8 c7c8 d8c8 c1c8,887,gr mt op
CcJEq,Rbr5/3kn1p1/2p2p1p/NpPp4/1P1P4/2B2PP1/7P/6K1 w - - 1 36,g1f2 b8g3 h2g3 c8a8,849,ab en
IYQ0F,5kr1/pp3p2/3qpp2/3p4/3P4/2P1Q1NP/PP3PP1/6K1 b - - 6 26,f8e7 g3f5 e7d7 f5d6,854,en fe
8U7z7,8/8/2b1k1r1/3pP2P/2p1p1p1/2P3P1/5R2/3B2K1 b - - 0 39,g6g8 f2f6 e6e5 f6c6,892,en sp
9kHcz,4r3/3r1pkp/p5p1/1pqP2N1/4b3/4P3/3R2PP/3QR1K1 b - - 3 30,f7f6 g5e6 e8e6 d5e6 d7d2 d1d2,874,ga
Lw8AD,8/3nkpN1/7p/n3p3/4P2P/1p2BP2/4K1P1/8 w - - 0 44,e2d2 a5c4 d2c3 c4e3,883,al en
9cStp,2q3k1/5pp1/p3p2p/1p1bP3/1P6/P2BQP2/6PP/6K1 b - - 1 30,c8c3 d3h7 g8h7 e3c3,833,ab en
7GaFn,1r6/p3Rpkp/2p2pp1/2N5/5r2/P1P5/1P3PKP/8 b - - 2 25,b8b2 c5e6 g7h6 e6f4,850,en fe
67SdX,5r2/1p3p2/p3p3/5rk1/1PP5/3Q4/P5P1/6K1 b - - 2 36,f8g8 d3g3 g5f6 g3g8,888,en sp
7uCCo,3k4/8/4R2b/7P/6K1/6P1/8/6r1 b - - 8 48,h6d2 e6d6 d8e7 d6d2,841,en ga
30dmM,8/ppp5/7Q/1k3p2/4q3/8/PP3PPP/6K1 w - - 1 27,h6d2 e4b1 d2c1 b1c1,893,en gr mt
48Xmd,2NR1k2/pp4p1/2p2p1p/P1P2b2/5P2/6KP/4r1P1/8 b - - 11 35,e2e8 d8e8 f8e8 c8d6 e8d7 d6f5,832,al en ga
D8At7,1r6/1p1qkbp1/pQBp1p2/2p1p3/P3P1P1/2PPKP2/8/1R6 b - - 3 25,d7c6 b6c6 b7c6 b1b8,899,ab en
GT4Y2,r1bq1rk1/2p1bppp/pp3n2/3p4/3QPP2/P1N2B2/1PP3PP/R1B2RK1 w - - 0 12,e4e5 e7c5 d4c5 b6c5,887,fe
GYoXF,8/7R/p7/1p6/1P2kpP1/r7/8/4K3 b - - 0 41,e4f3 h7h3 f3g4 h3a3,827,en sp
8NEzB,R3r2k/1p2Q1pp/5p2/p7/q7/7P/5PP1/3R2K1 b - - 0 33,e8a8 d1d8 a8d8 e7d8 a4e8 d8e8,837,en gr mt
5eIQq,8/pR5p/6pk/2p5/6PP/1Pn3K1/r7/8 b - - 0 33,a7a5 g4g5 h6h5 b7h7,881,al en mt
E9fKa,4r1k1/B1p2ppp/2p5/1b2b3/8/2N5/PPP2PPP/R5K1 w - - 1 20,a1e1 e5h2 g1h2 e8e1,856,ab en
6n7Jq,5rk1/2qb1pp1/3ppb1p/prp5/P3P3/1P1BQP2/2P3PP/3R1RK1 w - - 0 20,a4b5 f6d4 e3d4 c5d4,885,fe
2nWZ0,2k4r/3b2p1/R1n2p2/3p4/3P4/2P1r1B1/3N2RP/6K1 b - - 0 27,e3c3 a6a8 c8b7 a8h8,899,sp
AYGYQ,r1r4k/6pp/pRb5/3Pqp2/8/P3P3/2P3PP/3Q1RK1 w - - 0 30,d5c6 e5e3 g1h1 e3b6,894,en ga
6IlCP,4k3/p4pp1/8/8/8/2P2PQ1/PP2q1PP/3rRb1K w - - 2 33,e1e2 f1e2 g3e1 d1e1,868,ab en gr mt
HWlAv,5r2/pp3pk1/2pn1p1p/8/3P3N/2P1R1PP/P4P2/6K1 b - - 6 30,f8e8 h4f5 d6f5 e3e8,896,al en
0s4q6,4r1k1/2q2p1p/p5p1/1p1R3r/4p3/1B3QP1/PPP2P2/1R3K2 w - - 0 27,f3e3 h5h1 f1g2 h1b1,882,sp
GIWcL,4rrk1/pBp3pp/1n1p4/5p2/2P2P2/3n4/PP1B2PP/1R3R1K b - - 1 19,b6c4 b7d5 g8h8 d5c4,817,ga
BfjeE,8/R5pk/1p3r1p/3pN3/3P4/1P2P3/3b2PP/6K1 w - - 4 28,a7d7 d2e3 g1h1 f6f1,888,en gr mt
8Nuwi,r1bq2k1/ppp2ppp/2N5/8/3p4/1BnP4/P1P2PPP/R1B1rRK1 w - - 0 13,c6d8 c3e2 g1h1 e1f1,895,al gr mt
BVwxV,6k1/5pp1/p5Rp/1p6/3p3P/3PP3/PP2K2b/R2B3q b - - 0 30,f7g6 d1b3 g8f8 a1h1,882,ab en
00KMV,1r3k2/1p1q1p2/p2p1np1/2pP2bp/2P1P1n1/1PQ3P1/P3N1K1/3N1R1R b - - 11 28,f6e4 c3h8 f8e7 h8b8,896,sp
4IeOH,5r2/p5pk/5p1p/3Q1p2/3P2q1/2P1P3/P3KP2/7R w - - 3 27,f2f3 g4g2 e2d3 g2h1,822,en ga
JT8U5,r3k3/1pb2pp1/p1nqpBp1/3p4/1P1P2P1/P1N5/4PPB1/R2QR1Kr w q - 1 18,g2h1 d6h2 g1f1 h2h1,845,al mt
7HXxu,8/p7/1p1K4/3PP3/8/2P3pB/PP3k1b/8 w - - 1 38,e5e6 g3g2 d6c6 g2g1q,857,ab en
GyOmQ,2k1r2r/pp3pp1/3p3p/1Pp2N2/PnP5/2K1bP2/4N1PP/R3R3 b - - 1 23,e3g5 f5d6 c8c7 d6e8,869,ga
Cthe3,2rr4/kp1P4/p4Q2/4pP2/4P3/3R4/PP4PP/7K w - - 1 32,f6d8 c8c1 d3d1 c1d1,836,en gr mt
B7GuY,rn1q1rk1/p6p/1pp2pp1/3b4/1P1PN3/P1Q5/3N1PPP/2R1R1K1 b - - 4 20,f8e8 e4f6 d8f6 e1e8,826,ab al
MtH4D,r2qk1r1/ppp2p2/3p1p1p/4n2Q/2B1P3/2P5/PP1N1PPK/R3R3 w q - 3 15,h5h6 e5g4 h2g1 g4h6,875,ga
BYPl2,r2k1n2/2R3pp/4pp2/3p4/1P1P4/1r1NP1B1/p4PPP/R5K1 w - - 12 28,d3c5 b3b1 a1b1 a2b1q,842,gr mt
2ACN2,1r3r2/3R3p/6pk/p7/8/PPp4P/B1P2nP1/2K2R2 w - - 4 28,d7a7 f2d3 c2d3 f8f1,803,ab en
24l0W,r3kb1r/p4p1p/2p1b1p1/1pn3q1/4P2N/2P1N2P/PPQ3BB/R3K2R w KQkq - 0 19,c2f2 c5d3 e1e2 d3f2,800,ga
FJwcG,5r2/1p4k1/p2P4/2p5/2Bn4/3P3Q/PP4PP/6K1 w - - 3 28,c4e6 d4e2 g1h1 f8f1,916,en gr mt
5JbYk,8/8/5k2/1p1p4/p1pP2P1/P1Pbp1K1/1P6/3B4 w - - 0 51,g3f4 e3e2 d1e2 d3e2,930,en ge
HZPaL,rn2qrk1/1pp5/p2pPn1p/2bN1p2/2P1p2p/P3P3/1P3PPP/R2QKB1R b KQ - 1 14,e8c8 d5e7 g8h8 e7c8,968,ga
4aXe0,5k2/1b5p/p3P3/3P3Q/3K2p1/4R1P1/7P/3q4 w - - 21 51,d4e5 d1d5 e5f4 d5h5,937,en sp
36Klc,1r2bb1r/p1kRpQ2/4Bp1p/qp6/4P3/2N5/PPP2PPP/1K5R b - - 2 16,e8d7 c3d5 c7b7 e6d7,932,al
MCI2h,r1b1kb1r/ppqp1ppp/4p3/4n3/4P3/2NB4/PPPB1PPP/R2QK2R w KQkq - 0 11,d2f4 e5d3 d1d3 c7f4,999,ab
J2Zvw,r1b5/pp6/3p2k1/q6p/4PB2/5Q2/P1PK1PP1/7R w - - 2 35,d2d1 c8g4 f3g4 h5g4,956,en fe
2AhH2,k3r2r/P1b5/PNpq1p2/3p4/2PP4/1Q5p/4BRn1/R6K b - - 0 35,a8a7 b6c8 e8c8 b3b7,993,mt op
2GBI1,7Q/pk6/1p6/8/8/3n4/P1p3P1/6K1 w - - 1 41,h8g7 b7a6 g7d4 c2c1q,980,en ve
DBM2y,rnbqk2r/pppp2pp/5n2/6B1/8/2N5/PPPKPbPP/R2Q1BNR b kq - 1 6,f6e4 c3e4 d8g5 e4g5,981,ge
FUcKb,5r2/5qpk/pN5p/1p3p2/5Q1P/P1n1P3/5PP1/3R2K1 w - - 4 31,d1d7 c3e2 g1f1 e2f4 d7f7 f8f7,922,en ga
Hs8Bw,8/8/1k6/3pP3/bPpP4/2P4Q/3K1P1P/3r4 w - - 5 50,d2e3 d1d3 e3f4 d3h3,961,en sp
DIAVX,6rr/pp2kpQ1/2bpp1p1/2p3NP/5qR1/2P5/PP3PP1/R5K1 b - - 4 28,f4g4 g7f7 e7d8 g5e6 g4e6 f7e6,975,al
7dRYb,7k/1p4p1/4p3/pb3p1N/2r5/P1Br1P1P/1K4P1/2R5 b - - 1 31,b5a4 c3g7 h8h7 c1c4,966,ab en
JeEgc,r1b1kb1r/pp3ppp/4p3/q1NpPn2/3Q1P2/P1P5/1P4PP/R1B1KB1R w KQkq - 3 13,c5b3 f5d4 b3a5 d4c2,994,fe
CC216,3r1k2/2r2ppR/p3pNn1/1pp1P1P1/5P2/P7/1PP5/2K4R b - - 4 34,d8d4 h7h8 g6h8 h1h8 f8e7 h8e8,975,en mt op
7v810,r5k1/pR3ppp/4b3/1Q2p3/P3P3/8/3P1PPP/q1rB1RK1 b - - 6 21,c1d1 b7b8 a8b8 b5b8 e6c8 b8c8,973,gr mt
3xzke,6k1/8/2b1p1p1/p2pP3/p2P1n1p/N1P1KP2/1P6/5B2 b - - 1 41,h4h3 e3f4 h3h2 f1g2,997,en ve
B9Xhr,8/6k1/P7/8/1P1P4/5pp1/3K3p/7B w - - 0 49,a6a7 g3g2 a7a8q g2h1q,961,en ge
D7ITw,1n3rk1/p4ppp/qp6/3Q4/5Bn1/2N3bP/PP2P3/R4K1R w - - 0 19,f4g3 g4e3 f1g1 e3d5,979,ga
L9pUL,r4rk1/pp3ppp/2p3b1/3qP3/3P2PN/4Q2P/PP3P2/R3K2R w KQ - 0 19,h4g6 d5h1 e1e2 h1a1,983,sp
HR91H,8/8/R5kp/6p1/2N5/1p3P1P/6PK/4q3 b - - 1 41,g6h5 g2g4 h5h4 a6h6,901,al en mt
6gDyr,8/8/p1p3p1/1pP2pKp/1P5P/k2b1PP1/3B4/8 w - - 2 43,g5g6 f5f4 g6h5 f4g3 h5g4 g3g2,940,ab en
DAwhB,r2qkb1r/pp2pp2/2p3Qp/4n1p1/2BPN3/8/PPP2PPP/R1B1R1K1 b kq - 0 14,e5g6 e4f6,975,fe mt
FvMwQ,3r3k/6pp/8/1R6/3qP3/1Qr2P2/P5PP/1R5K w - - 1 32,b3b2 d4d1 b1d1 d8d1,927,en gr mt op
FVpII,5r2/1p4k1/3b1p2/p2p1Qp1/3Pn1P1/2q1B3/P5RP/5RK1 w - - 2 31,f5d7 f8f7 d7f5 c3e3,999,ve
Ahf0r,r6r/1p1k1ppp/2ppb3/p7/2P1PP1P/3B4/P1PK2P1/R6R b - - 0 15,g7g6 f4f5 g6f5 e4f5 e6c4 d3c4,941,en ge
87huE,7r/2k1r1pp/ppPb1n2/3p2P1/8/P1NN4/1BP2P1P/1R4K1 b - - 0 24,f6e4 c3d5 c7c6 d5e7,966,ga
1epvO,2r3k1/5ppp/p3pqn1/1p6/8/1P1Q2P1/P4P1P/1B2R1K1 b - - 0 28,g6e5 d3h7 g8f8 h7h8 f8e7 h8c8,989,en sp
6RA5U,2r2rk1/1R5p/6p1/3p4/3b4/2N3P1/PP4KP/5R2 w - - 1 29,c3d5 c8c2 g2h3 f8f1,977,al en
0xo9b,3r4/p3qpk1/6p1/2p4r/2Pb1Q2/1P3R1P/P4PP1/1B3RK1 w - - 11 35,f1d1 d4f2 g1f2 d8d1,981,ab
LKqls,r1b1k1nr/pp1q1ppp/8/2pp4/3b4/1Q6/PPPB1PPP/R3KB1R b KQkq - 3 11,g8f6 f1b5 e8g8 b5d7,912,fe
4rp4W,2k1r3/ppp3p1/1bp2p2/5P1b/4P1q1/2NP2Pp/PPPQ3P/4RR1K w - - 1 22,c3a4 g4f3 f1f3 h5f3 d2g2 h3g2,975,mt op
7UmBH,2k5/pp3ppp/8/2b1r3/2p1n3/4B3/PPP2PPP/R2N1K2 w - - 2 19,e3c5 e4d2 f1g1 e5e1,968,en gr mt
I7PSj,4r1k1/p4ppp/1p6/8/3b4/3QBP2/1q3P2/5K1R b - - 3 30,b2a1 f1g2 a1h1 g2h1,960,en ve
AXx9B,r4rk1/1pp2ppp/p2pb3/4n3/4PP2/P1P1P3/1P1NB2P/R3K2R b KQ - 0 15,e5d7 f4f5 e6f5 e4f5,969,ge
GBSq2,2k2r1r/pp3qp1/2pp4/2n1p1Bn/4P2P/P2P4/1PPNQ3/1K1R3R b - - 3 21,h5g3 e2g4 f7d7 g4g3,980,ga
D08tn,8/8/8/8/p7/1r2kpK1/5R2/8 b - - 5 60,a4a3 f2f3 e3d4 f3b3 a3a2 b3a3 a2a1q a3a1,979,en sp
GgDbl,8/1R6/4Np1k/4P1pp/5P2/b5PK/2r4P/8 w - - 0 43,e5f6 g5g4 h3h4 c2h2,947,al en mt
5glMj,2rq2k1/pp4pp/3p4/4p1b1/3nPr2/8/PB1Q2PP/1B1R1RK1 w - - 0 21,b2d4 f4f1 d1f1 g5d2,945,ab
HSnAO,4r1k1/q3bp2/7p/2p3p1/P1B2Q1P/1P3P2/6P1/2KR4 w - - 0 29,h4g5 e7g5 f4g5 h6g5,942,en fe
DD6do,6rk/6pp/bp3p2/p2R4/3P2RN/7P/Pr3PPK/8 b - - 1 29,b2a2 h4g6 h7g6 g4h4,988,en mt op
DiBze,2k3nr/ppp2ppp/2n5/8/8/4PB2/P4PPP/3R2K1 b - - 0 15,c6a5 f3g4 f7f5 g4f5 c8b8 d1d8,943,en gr mt
7uBNi,8/8/6p1/2KP1p1p/4k3/8/8/8 b - - 0 57,e4e5 d5d6 e5e6 c5c6 f5f4 d6d7 e6e7 c6c7,932,en ve
02utb,8/3b2r1/k6p/p4p2/4pr2/P5R1/1R3P1N/7K b - - 3 39,g7g3 f2g3 f4f3 h2f3,973,en ge
IkJgn,4r1k1/b4ppb/p6p/8/P6N/4P1PP/1B3nB1/2R3K1 w - - 0 29,g1f2 a7e3 f2f3 e3c1,968,ga
Jlo8N,8/8/5k2/p4p2/1pP1b1p1/1PbNP1P1/P1B1K3/8 w - - 4 47,c2d1 e4f3 e2f2 f3d1,993,al en sp
BfEmQ,6k1/p1N1p1bp/4R1p1/8/3r4/2R5/Pn3PPP/6K1 w - - 0 24,g2g3 d4d1 g1g2 g7c3,919,ab en
JG5bh,4q1k1/pQ3ppp/1p2r3/8/8/1P4P1/P4P1P/2R3K1 b - - 3 26,g7g6 c1c8 e8c8 b7c8,931,en fe
DN8Md,3r2k1/2Q2ppp/8/4PR2/8/p6P/2pq2PK/8 b - - 0 35,c2c1q c7f7 g8h8 f7f8 d8f8 f5f8,971,en gr mt op
6JiM8,8/1p6/p1r5/3pp1k1/8/P2PK3/1P3R2/8 b - - 0 41,d5d4 e3e4 c6c5 f2f5 g5g6 f5e5,994,en ve
2QUwp,8/4kp2/4pRp1/1p2P3/p1pP4/P1P3n1/1P2K3/8 w - - 8 49,e2f3 g3h5 f3g4 h5f6,992,en ge
FxN34,r2qk2r/p3Bpbp/2p3p1/4p3/3p4/2P2Q2/PP2KP1P/RN1R4 b kq - 0 16,d8e7 f3c6 e7d7 c6a8,921,ga
HKGq0,8/6pk/6p1/6P1/R3K2P/8/8/7r w - - 26 92,e4f4 h1h4 f4e3 h4a4,954,en sp
0j56x,6k1/p4pp1/7p/6b1/1P6/3B1QPK/1q5P/8 b - - 5 44,b2b4 f3a8 b4f8 d3h7 g8h7 a8f8,987,al en
82IhQ,5r2/6p1/7p/1p1kp3/1Prp3P/2PK1PP1/2R5/5R2 b - - 2 36,e5e4 f3e4 d5e6 f1f8,984,ab en
EFNDV,2rq1rk1/1p2bppp/p4n2/4p3/3NP3/P1N1Q2P/1PP3P1/R4RK1 w - - 0 17,d4f5 e7c5 e3c5 c8c5,963,fe
2jneH,6rk/6p1/1p2Q1Rp/p7/1q6/1P1P3P/6P1/7K b - - 15 36,b6b5 g6h6 g7h6 e6h6,952,en mt op
2MI5p,r1b1kr2/pppp1ppQ/5q2/2b5/4P3/3B4/PPn2PPP/RNB1R1K1 w q - 0 12,d3c2 f6f2 g1h1 f2e1,956,ga gr mt
ISHPG,2r5/q2R2pk/4Q2p/8/7n/p7/P4PP1/B5K1 b - - 0 36,c8c1 g1h2 a7d7 e6d7,971,en ve
93g0U,3r1rk1/2q2ppp/p2pb3/1p2p1b1/4P3/N1PQ1B2/PP3PPP/R2R2K1 w - - 5 18,a3c2 e6c4 d3d2 g5d2,994,ge
K8gLq,8/pp6/4rpk1/2Pb2p1/3B4/P1PK2P1/5P2/R7 w - - 4 35,a1b1 d5e4 d3c4 e4b1,976,en sp
73Nqd,4Q3/1p6/3q2Rp/1p1p1kp1/1P1P4/P5PK/2r4P/8 w - - 6 35,g6d6 g5g4 h3h4 c2h2,956,al en mt
8Vhq5,5Nk1/1q2p2p/n2p2p1/1p3pP1/8/7P/PPP2P2/2KR1B1R b - - 0 22,b7h1 f1c4 b5c4 d1h1,960,ab en
6Sdx7,r4q1k/1pp3p1/3p1nQp/p1bP4/5r2/P4N1P/1P2RPP1/4R1K1 b - - 12 22,f6d5 e2e8 a8e8 e1e8,984,fe
4ceWt,2R3k1/pp3pp1/6np/8/1P4Q1/P4N1P/4rqPK/8 b - - 1 28,g8h7 f3g5 h6g5 g4h5,964,en mt op
GUJHG,6k1/3b2pp/8/3Np3/pp2p2q/4P3/2r3P1/2B2RK1 b - - 0 34,h4g4 d5e7 g8h8 f1f8,920,en gr mt
25bMR,6k1/p3qn1p/1p6/2pQpp2/8/2P3BP/PP4P1/6K1 w - - 0 30,g3e5 e7e5 d5a8 g8g7,902,en ve
7NLeO,1r1qk2r/1p3ppp/p1npbNn1/2p1p3/2P1P3/P2P1NP1/1P3PBP/1RBQ1RK1 b k - 0 12,d8f6 c1g5 e6g4 g5f6,966,ge
26cTJ,5rk1/1b2bp2/pq1p3p/3Pp1p1/QPR1P3/6BP/N4PP1/6K1 b - - 0 25,f8c8 c4c8 b7c8 a4e8 e7f8 e8c8,935,ga
7XLxn,2r2r1k/pp2p1b1/4Q3/3n3p/3P4/1Bq1P2P/P2N1PP1/R3K2R w KQ - 1 23,b3d5 c3a1 e1e2 a1h1,976,sp
AB7DE,1k1r1b1r/pp2qp2/3p1n1p/4p2b/2Q1P3/2P1BN2/PP3PPN/R3R1K1 b - - 2 18,d8c8 e3a7 b8a7 c4c8,987,al
0A2V0,6k1/5ppp/r4n2/2b5/5P2/2P1p1P1/PP2Q2P/6K1 w - - 0 33,e2a6 e3e2 g1g2 e2e1q,916,ab en
Lxbiu,8/1B6/8/2k5/P1n2Rp1/6P1/1r3PKP/8 w - - 2 47,b7a6 c4e3 g2h1 b2b1 a6f1 b1f1,983,en fe mt
EFL37,1k4rb/2p3r1/p4p2/1p2pQ2/4P3/1PP1PNP1/q6P/3R1RK1 w - - 0 31,d1d7 g7g3 h2g3 g8g3 g1h1 a2g2,995,mt op
Gr6Jh,1r1q2k1/Q5pp/4p3/3p4/4p1n1/2N5/PPP3PP/5RK1 b - - 0 20,b8b2 a7f7 g8h8 f7f8 d8f8 f1f8,942,en gr mt
8Q7Wj,8/8/5N2/p7/2p1p3/P1p2k2/2K5/8 w - - 3 49,c2c3 e4e3 f6d5 e3e2 c3d2 f3f2,954,en ve
FzgVp,rnb1k1nr/pp1p1p1p/2p5/4p3/3PP3/2P2B2/P1P2PqP/R1BQKR2 b Qkq - 0 9,g2h2 f1h1 h2h1 f3h1,985,ge
0xbfm,2rq3r/pp1nkpbp/4p1p1/3p4/2BP4/5NP1/PPP1QPP1/R3K2R w KQ - 0 14,c4d5 d8a5 e1f1 a5d5,944,ga
Ip6QJ,8/pp2Rppp/8/2Pk1PP1/3N3P/1KP5/PP4r1/2b5 w - - 5 29,e7b7 g2b2 b3a4 b2b7,933,en sp
95a9I,5q2/6kp/3p2p1/3Qp3/p2n4/P2N4/1PP3PP/3R2K1 w - - 3 30,d1f1 d4e2 g1h1 f8f1,924,al en mt
JgkMS,rn1Q1b1r/pp4p1/2p2nkp/4pb2/8/2N5/PPP2PPP/R1B2RK1 w - - 0 11,f2f4 f8c5 g1h1 h8d8,970,ab
2m6mw,2r3k1/5pp1/p6p/8/8/3p2P1/PP3P1P/1R4K1 w - - 0 24,f2f4 d3d2 b1d1 c8c1 g1f2 c1d1,976,en fe
Enjxy,b5rk/r5p1/3p1pQp/2pPpP2/P1Pq4/7R/P5PP/5R1K b - - 0 44,a7a4 h3h6 g7h6 g6h6,964,mt op
IituW,2r1r1k1/p2Q1ppp/1p1B4/3pN3/3Pq3/4P3/P3bPPP/2R3K1 w - - 7 22,c1c8 e4b1 c8c1 b1c1,904,gr mt
8zMkG,8/4Kp2/4b3/8/7k/7p/8/6R1 w - - 7 53,g1g7 h3h2 g7h7 h4g3,979,en ve
8DPx6,6k1/pp1b1ppp/2pK4/8/5P2/P5P1/6BP/8 b - - 3 27,d7e8 d6e7 c6c5 e7e8,994,en ge
KqPaM,r7/1p2k1p1/p2qpr2/3p2Q1/bP1n4/P2B4/5PPP/R3R1K1 b - - 2 25,a8h8 g5g7 f6f7 g7h8,969,ga
D3YGt,8/3k4/8/3P4/R4p2/P4K2/7r/8 w - - 0 44,f3f4 h2h4 f4f5 h4a4,957,en sp
8scwy,5rrk/p4ppp/4p3/3pP1Q1/1q1P3R/8/1P4PP/5RK1 b - - 3 30,b4b2 h4h7 h8h7 g5h5,997,al en mt op
81NjL,rn3rk1/ppp2pp1/5q1p/1P1PB3/2P5/1Q1B2Pb/P2b1P1P/R3R1K1 b - - 0 19,f6f3 d3h7 g8h7 b3f3,966,ab
JEpH7,2r1nrk1/1p2qp1p/p2p2p1/2n5/2PN4/B1P5/P5QP/1R3R1K b - - 3 23,g8g7 d4f5 g7h8 f5e7,966,fe
8Vlba,2b2rk1/q2p2pp/p7/1p1N4/6P1/6BP/P1QPPb2/R3K2R w KQ - 0 18,g3f2 a7f2 e1d1 f2f1 h1f1 f8f1,994,gr mt
5uB9D,8/8/1N6/2k5/1pp4p/4K2P/8/8 w - - 4 50,b6a4 c5b5 a4b2 c4c3 e3d3 c3b2,909,en ve
Ljdtb,r1bqk2r/ppp1bpp1/5n1p/3P2N1/2P1p3/8/PBPP1PPP/RN1Q1RK1 w kq - 0 10,b2f6 e7f6 g5e4 f6a1,990,ga ge
KT7p3,2b5/8/3P1kBp/p1p1p2P/1pP1K3/1P6/P7/8 b - - 0 39,f6e6 g6f5 e6d6 f5c8,946,en sp
0pPMf,5rk1/ppp3pp/3p4/3Pp3/2PnNP2/8/PP4PP/5RK1 w - - 1 22,f4e5 d4e2 g1h1 f8f1,966,al en gr mt
AAgKR,r2q1rk1/pp1n1pb1/2p1p2p/3p2n1/2PP4/1PN1PBB1/P4PP1/R2Q1RK1 w - - 0 16,g3h4 g5f3 d1f3 d8h4,901,ab
AftVL,r1bqk2r/pp3p2/4p3/2ppPn2/6B1/1PPPb3/P5PP/RNBQ1RK1 w kq - 2 14,g1h1 f5g3,944,fe mt
HG0U0,r4qk1/pp3r1p/5NpQ/8/3p4/3P1P2/PP6/1K5R b - - 3 26,g8h8 h6h7 f7h7 h1h7,991,en mt op
KYMHN,8/6k1/4r1np/P7/6KP/1P1R2P1/8/8 b - - 2 53,g6e5 g4f5 e6a6 f5e5,986,en ve
Fxtk5,r3k2r/1p3ppp/p1n1p3/3pP3/3P1PP1/N1P2R2/1B2QKP1/q7 b kq - 1 21,a1h1 f3h3 h1h3 g2h3,918,ge
JW0EX,8/6kp/3q4/Q3b1p1/P3R3/1P2n2P/2r2PP1/2R3K1 w - - 0 43,c1c2 d6d1 a5e1 d1e1,951,en ga mt
Jqvfk,5Q2/8/8/1p4Kp/1k6/7P/8/q7 b - - 0 66,b4a4 f8a8 a4b3 a8a1,957,en sp
M0k5v,r2qkbr1/pp2pp1p/2n5/1B1pP2p/3P2b1/5N2/PPQ2PPP/RN3RK1 b q - 3 11,g4f3 b5c6 b7c6 c2c6 d8d7 c6a8,965,al
LabDH,2r2rk1/1p3ppp/3qb1n1/p2pp2N/1p2P3/P2P1B2/1R1K3Q/1N5R b - - 1 28,b4a3 h5f6 g7f6 h2h7,957,ab mt op
Jl0jc,3r1rk1/pp1n2p1/3p1pq1/2p1n1N1/1PP4Q/P3P2P/1B3PP1/2RR2K1 w - - 0 24,g5e4 e5f3 g1h1 f3h4,984,fe
H4R22,rn1qr1k1/5pp1/2pb1pp1/8/1p1P2PP/4BN2/1PPQ1P2/2KR3R w - - 0 17,h4h5 a8a1,943,gr mt
Em95r,8/8/6p1/8/2pk1KPP/3pN3/8/8 w - - 2 61,e3c4 d4c4 f4e3 c4c3,999,en ve
BTDEK,6k1/8/6P1/3n2KP/8/pp6/8/B7 w - - 0 57,h5h6 b3b2 a1b2 a3b2,911,en ge
HiY9Q,r3k1nr/pp1b1ppp/1qn1p3/3pP3/3P2Q1/1P3N2/P2N1PPP/R3KB1R b KQkq - 0 10,g8h6 g4g7 h8g8 g7h6,994,ga
Ghm4O,2r5/p4rk1/2pRR2p/6p1/2K5/8/P7/8 b - - 0 34,c8h8 e6g6 g7f8 d6d8 f8e7 d8h8,979,en sp
21BaS,6rk/p1p2p1p/1p1n1q1r/3p1p2/P2P1P2/2PQ1PPP/6R1/2B3RK w - - 1 25,h1h2 h6h3 h2h3 f6h6,975,al mt op
K1wxG,r2qk2r/1p1bpBbp/p1n3p1/4P3/6n1/2N2N2/PPPB1QPP/R3K2R b KQkq - 0 12,e8f7 f3g5 f7g8 f2f7,973,ab mt
EdmxH,r1b4r/2q1k1p1/p3p1Bp/1p1pn3/5P2/1NN5/PPP1Q1PP/R6K b - - 0 19,e5g6 c3d5 e7f7 d5c7,927,fe
1aCqq,7k/p1p3pp/8/2b1nrQ1/2B1q3/5N1P/Pr2N1P1/3R1K1R b - - 1 27,f5g5 d1d8 c5f8 d8f8,972,gr mt
BeqEc,8/8/6p1/6r1/K3P3/2B5/8/6k1 b - - 1 57,g5c5 c3d4 g1g2 d4c5 g2f3 e4e5,980,en ga ve
Dkqvr,r3kb1r/ppp3pp/2n2p2/8/5n2/2P3BP/PP2BPP1/RN2K2R b KQkq - 2 16,f4g2 e1f1 g2e3 f2e3,985,ge ve
JdQ32,r3kbn1/p1q1p1pr/4b1NB/2ppP3/3p4/8/PPP3PP/RN1Q1RK1 b q - 0 13,h7h6 f1f8 e8d7 f8a8,987,sp
62gL2,8/2p2k2/8/5p2/8/P2P1q1P/7R/4R2K w - - 1 39,h1g1 f3g3 g1f1 g3h2,994,al en ga
JiUZN,3r2k1/1b4pp/pn3p2/1p1P4/1P2N2r/4Q3/P4PPq/2RR1K2 b - - 1 25,d8e8 e4f6 g7f6 e3e8,997,ab
5A1n4,6k1/1p4pp/p1b5/5Q2/2q2P2/P1N1p2P/1PP3r1/6RK w - - 0 31,g1g2 c4f1 h1h2 f1g2,964,en fe mt
JZxz6,5rk1/pp4p1/5r1p/3R3Q/2PP4/2P1RN2/6PP/1q4K1 w - - 1 27,e3e1 b1e1 f3e1 f6f1,993,mt op
Jwefn,2r2rk1/pp1b2pp/4pqp1/2P1R3/8/1P6/PB3PPP/2RQ2K1 w - - 1 20,d1d7 f6f2 g1h1 f2f1 c1f1 f8f1,975,ga gr mt op
I62V3,1k5r/ppp5/2p3Qr/4P3/3P2pp/2P3Pq/PP3PNP/R3R1K1 b - - 0 25,h6g6 g2f4 h4g3 f4h3,972,en ga ge
CJsya,8/8/5p1k/1R5P/6K1/8/8/6r1 w - - 8 68,g4f5 g1g5 f5f6 g5b5,991,en sp
6uGdT,8/pp6/2pPk1p1/4Bb2/5K2/P1P5/1P6/8 w - - 1 51,c3c4 g6g5 f4g5 e6e5,971,al en
IGOir,rn2k2r/ppq2ppp/2p1pn2/1P6/1b1P2b1/2N1BN2/P1PQBPPP/R4RK1 b kq - 7 11,f6d5 c3d5 c6d5 d2b4,924,ab
KHcIa,2rq2k1/pQn1p1bp/1n1pr1p1/2pN4/5PB1/7P/PP3KP1/R1B4R b - - 5 19,b6d5 g4e6 c7e6 b7d5,976,fe
2bCNL,4r1k1/p1pq1ppp/4r3/2P5/8/3RPQ2/PP4PP/5RK1 b - - 0 21,d7d3 f3f7 g8h8 f7f8 e8f8 f1f8,993,en gr mt op
BU52T,8/7p/5pp1/2k2P2/3p1PP1/3K4/6P1/8 w - - 0 42,f5g6 h7g6 g4g5 f6g5 f4g5 c5d5,990,en ve
31ibw,8/5b2/6P1/5P2/1p6/k3K3/8/8 b - - 0 44,f7g8 f5f6 b4b3 f6f7 g8f7 g6f7 b3b2 f7f8q,984,en ge
F57GV,8/5pk1/4b3/3p4/R4K2/2p4r/PP6/5R2 w - - 0 48,b2c3 h3h4 f4e5 h4a4,994,en sp
3UGDf,2r1rbk1/5pp1/1q5p/ppp1B3/4B3/1P3Q1P/P5P1/2R2R1K b - - 0 25,e8e5 f3f7 g8h8 f7f8 c8f8 f1f8,984,al mt
5M8eU,5r2/ppQ1N1kp/3r1pp1/8/8/PB6/1P3qPP/R6K b - - 0 27,d6d2 e7f5 g7h8 c7g7,991,ab mt
4EEK3,r4rk1/p4pp1/4p3/2p1P3/3pN1n1/8/PP4R1/R5K1 b - - 1 28,g4e3 e4f6 g8h8 g2h2,979,en fe mt
E3v2Q,7k/4bBpp/p3Q3/3pP3/P1p5/2r1q3/6PP/6RK b - - 0 30,c3c1 e6c8 e7d8 c8d8,969,en gr mt
1FLWV,5r2/8/8/2p2R2/5rKP/3k4/8/8 w - - 0 56,f5f4 f8f4 g4f4 c5c4,979,en ve
LMFwt,r1b1k1nr/pppp1ppp/8/4nP2/1b3B2/2N3P1/PPP1N2P/R3KB1R b KQkq - 4 11,e5f3 e1f2 b4c5 f2f3,970,ge
DiF0p,8/1pp5/6p1/rp1q1pQp/6kP/8/P7/5K2 b - - 1 46,g4f3 g5g2 f3f4 g2d5,992,en sp
FWyv9,8/3R3p/6pk/8/5PPP/5K2/8/4q3 b - - 4 48,e1e6 g4g5 h6h5 d7h7,980,al en mt
5xVQ7,2kr3r/ppb1qpp1/2p3p1/2PpP3/1P3P2/P5P1/3QB2P/2KRR3 b - - 2 23,h8h2 e2g4 c8b8 d2h2,967,ab
AvC05,2r4r/pp1pkppp/1bn2q1n/4p3/2B1P3/5N2/PP3PPP/R1BQ1RK1 b - - 1 12,h8d8 c1g5 f6g5 f3g5,946,fe
35ZrY,r1b2rk1/1p3ppp/pq2p1n1/7Q/4N3/3B4/PPP2PPP/3R1RK1 b - - 5 16,g6f4 e4f6 g7f6 h5h7,958,mt op
Ky7Qv,6k1/1p3ppp/2p1q3/r2p3r/4b3/P3B1QP/2P1P3/R5KR b - - 3 32,e4h1 g3b8 e6c8 b8c8,997,gr mt
KiFDl,2r5/8/4R3/2k5/5BPP/5P2/r7/5K2 w - - 3 45,f4d6 c5d5 e6e1 d5d6,956,en ve
E85MS,2r2rk1/1p3bp1/p1nbp1q1/3N1pPp/5P2/PN1B1R1Q/1PP4P/4R1K1 b - - 0 21,e6d5 d3f5 g6f5 h3f5,982,ga ge
6Apzq,3k4/R2n2B1/p2P1pr1/8/4p3/KP6/5P2/8 b - - 1 34,g6g7 a7a8 d7b8 a8b8 d8d7 b8b7 d7d6 b7g7,943,en sp
9mVzb,1k1r4/2pqb3/PpB1pn1p/5p2/2QP4/1P2P3/4K3/B7 b - - 0 31,d7d6 a6a7 b8a7 c4a4 a7b8 a4a8,987,al mt
02yoc,4k3/7R/1pp3r1/8/P3r2p/1B3K2/1PP5/8 b - - 2 50,e4b4 b3f7 e8e7 f7g6,982,ab en ga
FtorG,8/5p1p/3R1pk1/R7/4pK2/8/4r1rP/8 b - - 1 42,g2h2 a5g5 g6h6 d6f6,964,al en fe mt
KTZAq,r2q1rk1/2p2pp1/1p1p3p/3np3/4N3/B2Q2PP/2B2P2/R4K2 b - - 1 23,d5b4 e4f6 g7f6 d3h7,950,mt op
0YrWG,r3r1k1/p4p2/1p4pp/8/3Q4/7R/PPq2PPP/R4K2 w - - 0 22,h3h6 c2e2 f1g1 e2e1 a1e1 e8e1,948,en gr mt op
56IIh,8/4k3/7R/5p2/KP6/4r2p/6P1/8 w - - 0 43,h6h3 e3h3 g2h3 f5f4,981,en ve
9p6L5,r3kbnr/pp3ppp/3p4/3P4/4b3/2B5/PP4PP/RN2KBNR w KQkq - 0 12,f1c4 e4g2 e1f2 g2h1,971,ge
Ir4hX,2r5/5pk1/8/1KP3P1/1R2P2p/8/8/8 w - - 0 50,b4b1 c8b8 b5a6 b8b1,932,en sp
LVN1v,1k1r4/pp4p1/2p4p/2PnR2P/8/6P1/PP1B1r2/1K1R4 w - - 0 27,d2f4 d5c3 b2c3 d8d1,999,ab en
I1pHT,4Rb1k/1b4qp/p4r2/1p1P4/3Q1P1p/2P5/PPB4P/7K b - - 2 34,f6d6 e8f8,997,fe mt
0u3BY,2r3k1/5ppp/1p2r3/pPb4P/P3Pq2/2R2P2/2KN3P/5QR1 b - - 1 34,c5g1 c3c8 e6e8 c8e8,989,gr mt
5KLEs,3r2k1/8/4p1PQ/R2pB1K1/8/4P3/4q1P1/2r5 b - - 6 40,e2e3 e5f4 e3f4 g5f4,993,en ve
CEKF5,r4rk1/pp3pp1/3p3p/3Pp3/6Pq/4R3/PP3PK1/R2Q4 b - - 0 20,g7g5 e3h3 h4h3 g2h3,975,en ge
I99F0,5r2/6bk/pq1pP1np/1p1Pp3/1P2Q3/P7/1BB2r1P/6RK b - - 1 31,f2c2 e4g6 h7h8 g6g7,979,ga mt
CyycR,5k1r/R5p1/2pr1nqp/1p3p2/3P4/2PQ4/PP3PPP/4R1K1 b - - 0 22,d6d7 a7a8 f8f7 a8h8,983,sp
5xDHx,3k4/1pp2pQ1/p7/4P3/8/1Pn1P3/P4PPP/3qNK2 w - - 1 25,e5e6 d1e2 f1g1 e2e1,950,al en mt
2OsjJ,r6r/ppp1nkp1/3p1p1q/3Pp2R/4P2P/4P1P1/PPP1B2K/R3Q3 b - - 4 24,h6e3 h5h8 a8h8 e2h5 h8h5 e1e3,977,ab
7CNaH,r1b1kb1r/p2p2p1/4p1Np/P1p5/1p2q3/8/1PP1BPPP/R2QK2R b KQkq - 3 16,e4g6 e2h5 g6h5 d1h5,946,fe
2P74l,r1b1nr1k/pp2N1pp/8/2p1p3/q1BpP1P1/1R3P2/P1P4P/1R3QK1 b - - 1 26,e8d6 e7g6 h7g6 f1h3,965,mt op
MOkY7,2Rrn1k1/5pp1/7p/p3pQ2/P2qP3/8/5PPP/R5K1 w - - 6 27,c8d8 d4a1 d8d1 a1d1,950,en gr mt
LiS8l,8/8/p1Rrk3/1p3p2/1P4p1/P3K1P1/8/8 w - - 12 53,c6d6 e6d6 e3f4 d6e6,989,en ve
3kZ0E,r3k1nr/ppp3pp/2Bb1p2/3q4/4pP2/1P2P1QP/PBPP2P1/R3K2R b KQkq - 0 12,d5c6 g3g7 e8c8 g7h8,947,ge
Dksb4,r3k2r/ppp2ppp/2nq4/5b2/3Pp3/4P3/PPQ2PPP/R3KBNR w KQkq - 0 11,f1b5 d6b4 c2d2 b4b5,932,ga
DCNKQ,8/2R5/1k6/1P6/8/2K5/8/1r6 w - - 10 60,c7c8 b1c1 c3d2 c1c8,942,en sp
9Ooe2,2bqr1k1/2r3pQ/p2bp1P1/3p2p1/3P1P2/2PB2R1/1P6/5KR1 b - - 4 31,g8f8 h7h8 f8e7 h8g7,920,al mt
JtqgI,r4r1k/1bp4p/p2P1q2/1p2n3/3Q4/1B4N1/PPP2PPP/R4RK1 w - - 5 22,a1e1 e5f3 g2f3 f6d4,901,ab
8qOY9,8/p3kp2/1p2p1p1/4P3/q1rp1P2/5R1P/P4QBK/8 w - - 0 37,g2f1 c4c2 h2g3 c2f2,986,en fe
LpwnD,8/8/2p5/1p4k1/1PbP3p/5P2/1R1R1NPK/r3r3 w - - 4 51,h2h3 e1h1 f2h1 a1h1,923,en mt op
2kdsy,r2qrk2/1QR1bppp/p4n2/1p6/5B2/5N2/PP3PPP/4R1K1 w - - 5 19,e1e7 d8d1 f3e1 d1e1 e7e1 e8e1,984,gr mt
BYWkR,6k1/pb3ppp/1p2p3/1Pp1Pn2/q7/N2Q1N1P/5PPK/8 b - - 1 24,a4f4 g2g3 f4d4 f3d4,983,en ve
IkGUi,r4rk1/pp2pp2/3p2pp/q7/2P5/2Q4P/PP3PP1/2R2RK1 b - - 0 17,a5a2 c1a1 a2a1 f1a1,974,en ge
Izs5L,2r3k1/pb4p1/1p1q1pNp/1Q1p4/3P4/4P2P/PP4P1/3R2K1 b - - 0 26,d6g3 g6e7 g8f7 e7c8,981,en ga
12saM,8/6p1/1r4k1/4Pp2/2p2P2/5KP1/1P6/7R w - - 1 45,h1h2 b6b3 f3f2 b3b2 f2e3 b2h2,939,en sp
ILY96,8/8/5pb1/P1kp2p1/1N3n1p/1P3P1P/2PK2P1/5B2 w - - 1 40,d2c3 d5d4 c3d2 c5b4,994,al en
3yfFQ,r3r1k1/p4ppp/1p1p1q2/3Pn3/2P3Q1/8/PP1P1PPP/R1B2RK1 w - - 2 15,g4d4 e5f3 g2f3 f6d4,986,ab
7lnBV,1r2r2k/1p4pp/2pN1b1q/3P4/1PP2P2/8/1B4Q1/5RK1 b - - 0 29,f6b2 d6f7 h8g8 f7h6,952,fe ga
EnKdo,4rb1k/p5pp/1p3p2/2p5/2Qp1R1N/PP4P1/5PKP/1q6 b - - 10 37,b1e1 h4g6 h7g6 f4h4,939,en mt op
Manqe,r2r2k1/p1RR1pp1/7p/8/4Pn2/2B2P2/PPP3PP/2K5 w - - 5 21,d7f7 f4e2 c1b1 d8d1,960,en gr mt
Kjq8K,r6k/pp5p/2n1qp2/2p3r1/2N5/3P4/PPP2PP1/R2QR1K1 b - - 1 19,g5g2 g1g2 a8g8 g2f1,978,ve
AVavo,8/2rq4/QRp1pk2/2Pp3p/3Pp3/4P2P/5P2/5K2 w - - 8 32,f1e2 c7a7 a6a7 d7a7,946,en ge
AinjX,2Q5/8/3Pk3/1p6/1P5p/5K2/4r3/3q4 b - - 1 69,e6d6 c8d8 d6c6 d8d1,999,en sp
Mqq3p,4kb1r/pp1bpppp/4n3/2qNP3/1P2P3/5P2/P3B1PP/3QK2R b Kk - 0 15,c5d4 d5c7 e6c7 d1d4,976,al
JC3kG,r4rk1/5ppp/4p3/p2q1P2/Rb1PN3/4PQ2/6PP/5RK1 b - - 0 25,e6f5 e4f6 g7f6 f3d5,968,ab
7c8zl,4R3/1kp3r1/p2n4/1p1N2n1/3P4/2P5/PP4PP/6K1 w - - 5 38,e8e5 g5f3 g1f2 f3e5,920,en fe
2fTyv,5Nk1/2q2p2/2p3pp/p6r/P4n2/5Q2/1P3PP1/3R1R1K w - - 1 27,h1g1 f4e2 f3e2 c7h2,967,mt op
Afaj5,3r1rk1/pp4pp/4R1P1/1Q6/3np3/6B1/PPP2PP1/2K5 w - - 1 22,b5e5 d4e2 c1b1 d8d1,948,en gr mt
8oanS,8/2P1k3/1K6/8/p7/P7/1Pb5/8 b - - 0 52,e7d7 b6b7 c2e4 b7b8,944,en ve
G9q2K,r1bqk2r/pppn1pp1/4pB1p/3p4/1bPP4/2N1P3/PP3PPP/2RQKBNR b Kkq - 0 7,d7f6 d1a4 c8d7 a4b4,948,ga
1qU8l,4r3/5p2/3kq3/p2p4/2p2Qp1/2P3P1/PPB2PPK/8 b - - 4 33,d6c6 c2a4 c6b7 a4e8,979,en sp
ElTIi,1R6/2K5/2P3p1/2kr3p/8/8/8/8 b - - 4 57,d5d6 b8b5 c5b5 c7d6,998,al en
Lj3nP,5rk1/pp2nrpp/1q1p4/2p5/4P3/1PNQ4/P1P2PPP/R4RK1 w - - 1 15,f2f3 c5c4 g1h1 c4d3,930,ab
5i55N,8/R4R1p/6p1/6k1/3r4/3r1PK1/PP3P1P/8 w - - 1 25,f7h7 d4g4 g3h3 d3f3,982,al en fe mt
JiJTS,8/8/1KB5/2P5/P7/6k1/6np/8 w - - 1 48,a4a5 h2h1q a5a6 h1b1,1053,en
CzDxm,r4r1k/p5pp/4R3/1p1Q2p1/8/8/PPq2PPP/4R1K1 w - - 0 23,d5g5 c2f2 g1h1 f2f1 e1f1 f8f1,1081,en gr mt op
KpdyF,8/8/8/2r5/8/8/R3pK2/3k4 w - - 4 70,a2e2 c5f5 f2e3 f5e5 e3d4 e5e2,1052,al en sp
I2cDO,rnbqkb1r/pp2pppp/2p2n2/8/2P1N3/8/PPQP1PPP/R1B1KBNR b KQkq - 2 5,c8f5 e4f6 g7f6 c2f5,1043,ab
7ZjBA,8/7p/p5pP/3kn1P1/2p1p3/4K3/P7/2R5 w - - 4 46,c1d1 e5d3 d1d2 c4c3,1065,en ve
AowQo,2r3k1/p4ppp/8/4pn2/2P5/1QN2P2/PPK1P2P/q5NR w - - 1 22,c3d5 f5d4 c2d2 d4b3,1014,ga
3GIQR,3r4/p5k1/5q1p/3P1pp1/2Q5/1P2B1PP/P4P1K/8 b - - 4 45,f6e5 e3d4 e5d4 c4d4,1099,en fe
BnWpw,r2q1rk1/ppp2ppp/1b2bn2/2p5/4P3/2PB1P2/PPQBN1PP/R4RK1 w - - 3 14,g1h1 c5c4 d3c4 e6c4,1086,ge
01pl8,3r4/pR1N2p1/2p2p1k/4p2p/2B1Pn1N/1P6/P1P2PPP/3R2K1 w - - 4 31,d7f6 d8d1 c4f1 f4e2 g1h1 d1f1,1069,al fe gr mt
8MSpd,3rnr1k/pp2q1pB/2p2pP1/3pn2Q/8/2N4P/P4P2/3R2K1 b - - 3 25,e8d6 h7g8 h8g8 h5h7,1030,ab al mt op
E03hb,1q3k2/p6p/5Qp1/5p2/4p3/2p1P1P1/P4PPK/3r4 b - - 2 34,f8e8 f6h8 e8e7 h8b8,1063,en sp
JM2zv,2kr3r/1pp1bp2/B1n1bq1p/3p4/Q2P2p1/N1P2N2/PP3PPP/R4RK1 w - - 0 15,a6b7 c8b7 a4b5 b7c8,1015,ve
B9K0c,1r1qk2r/1p3ppp/p1b1p2n/3pP3/Nb3P2/4B3/PP4PP/1BRQ1RK1 b k - 10 17,c6a4 d1a4 d8d7 a4b4,1084,ga
DZM3J,rnb1k2r/1p1p1ppp/p4n2/4p3/7q/1NP1PB2/PP1K2PP/RN2Q1R1 b kq - 5 13,h4h2 g1h1 h2h1 e1h1,1067,ge
1BTLN,8/r2Rppbp/p1k3p1/8/q1p3Q1/2P1B3/1P3PPP/6K1 w - - 6 28,d7a7 a4a1 e3c1 a1c1 g4d1 c1d1,1053,en gr mt
LSgDq,6k1/p1q2rBp/1p3Pr1/2p1nR1Q/3pP3/2P3P1/PP5P/6K1 b - - 6 32,e5d7 h5h7 g8h7 f5h5 g6h6 h5h6 h7g8 h6h8,1041,al mt op
23AMi,8/pp6/3p4/3Ppk2/7r/8/PP5p/2R4K b - - 3 41,f5e4 c1c4 e4d5 c4h4,1053,en sp
H4GTO,r5k1/pp3pp1/2p4p/8/1PPr4/P1R3P1/2B1QPK1/2q5 b - - 4 25,a8d8 c2h7 g8h7 c3c1,1096,ab en
FGAQa,4r3/7p/6p1/8/pk1P2P1/3K4/1P2R2P/8 b - - 0 56,e8e2 d3e2 b4c4 e2e3,1079,en ve
2ChZ4,6k1/1p1nqp1p/5np1/1r1P4/5P2/3Q1N2/6PP/2R3K1 w - - 0 31,d3b5 e7e3 g1f1 e3c1,1061,en ga
14Hj8,8/1pp3pk/3q1np1/1P2N3/3PQ1PP/8/7K/8 w - - 1 39,e4d3 f6g4 h2g2 g4e5,1040,en fe
BV2Vg,1r3k2/p4ppp/2p5/2K5/8/1P1r4/P3RPPP/R7 b - - 1 24,d3c3 c5d4 c3h3 g2h3,1064,en ge
59WM5,r1b2rk1/pp4pp/8/3N4/6n1/4P3/PP4PP/R4R1K b - - 0 20,b7b6 d5e7 g8h8 f1f8,1066,al gr mt
McfVt,r2qr3/ppp3pk/2n4p/5pn1/3P3R/1QP1PPP1/PP6/2K4R b - - 0 19,g5f3 h4h6 g7h6 b3f7 h7h8 h1h6,1029,al mt op
3xdFK,4k3/5p1p/1R2pBp1/6P1/1KP1b3/3r4/8/8 b - - 2 47,d3d1 b6b8 e8d7 b8d8 d7c6 d8d1,1091,en sp
9VVZb,r2q1rk1/p1pb1ppp/4pn2/1p4N1/2p1Nb2/8/PPQ1KPPP/2B2B1R b - - 2 17,f4c1 e4f6 g7f6 c2h7,1011,ab mt
DiOWd,6k1/1P2b2p/3p2p1/B1pPp3/P1p1b3/4P1P1/3Q3q/4K3 b - - 1 35,h2g3 d2f2 g3f2 e1f2 e4d5 b7b8q,1096,en ve
D24NY,r1bqk1nr/1pp2ppp/p1n5/8/1b1PB3/4B3/PP1N1PPP/R2QK1NR b KQkq - 2 8,c6d4 d1a4 c8d7 a4b4,1083,ga
CFOgp,2k4r/1pqnp1b1/p3p3/4P1p1/8/2N1Q3/PPP3P1/2K1RB2 w - - 0 20,e3g5 g7h6 g5h6 h8h6,1098,fe
5JUA2,r3k1nr/1p3ppp/1pb1p3/n2pP3/3P4/1P3NP1/P4P1P/RN2RBK1 w kq - 0 17,e1c1 a5b3 a2b3 a8a1,1072,ab ge
4Zwcl,r1b2rk1/pppp1qpp/8/3Qb3/8/8/PP3PPP/RNB1R1K1 w - - 4 14,d5e5 f7f2 g1h1 f2f1 e1f1 f8f1,1059,gr mt op
BCbva,7r/1p3k2/3p1p2/p1pPp3/P1P1Pbp1/1P5K/2B2P2/6R1 w - - 0 31,h3g4 h8g8 g4f3 g8g1,1048,en sp
Hg7k9,8/8/6p1/6Pp/5rkP/4K3/6R1/8 b - - 7 50,g4h3 e3f4 h3g2 f4e5,1086,en ve
Cmajj,r1b1k2r/2q1bppp/1n1ppn2/1N6/4P1P1/2N1BP2/PPPQ3P/1K1R3R b kq - 0 13,c7b7 b5d6 e7d6 d2d6,1039,ga
7pLtb,r2qk2r/pp1b1p1p/3p4/1B2p3/8/2P5/PP3PPP/R2QK2R w KQkq - 2 14,d1d6 d7b5 d6e5 d8e7,1095,fe
CFKOz,r1b2rk1/pp3pbp/1q1p1np1/2pP4/2Pn4/2BB1N2/PPQN1PPP/3R1RK1 w - - 4 15,f3d4 c5d4 c3d4 b6d4,1046,ge
K8OCG,r5k1/p1Q3np/1p4p1/8/2p5/4P3/2q3PP/5RK1 b - - 0 33,c4c3 c7f7 g8h8 f7f8 a8f8 f1f8,1011,en gr mt op
3BWdq,2r2k2/q5p1/6p1/2r5/1Q2P3/8/B4R2/7K b - - 13 49,f8e7 f2f7 e7e8 f7a7,1079,en sp
IPgK6,r1b1r1k1/p2n1pp1/1p1bq2p/8/3P4/4BN2/PPQ1BPPP/R4RK1 w - - 0 15,c2c6 d6h2 f3h2 e6c6,1003,ab
2Qex6,8/2p5/3p4/p1pPk1p1/P1P2pP1/1P1K4/6P1/8 b - - 0 43,f4f3 g2f3 e5f4 d3e2 f4g3 e2e3,1086,en ve
HQTtU,2kr1bnr/pp3ppp/2n1p3/3P4/5P1q/1QN5/PP2BP1P/R1B1K2R b KQ - 2 12,c6d4 b3c4 c8b8 c4d4,1066,ga
J9OFQ,r3k2r/pbppqppp/1pn5/2n1P3/2B5/B3QN2/P4PPP/1R2R1K1 b kq - 3 15,d7d6 e5d6 e7e3 e1e3,1088,fe
IaeP0,2r3k1/1p4rp/p3b2q/2Pp1nP1/4pP2/P3P3/4BB2/2RQ1RK1 b - - 0 31,h6h3 e2g4 h3g4 d1g4,1056,ge
0uU9p,3q4/p5k1/1p6/5Q1p/8/8/PP4PP/3r1RK1 w - - 1 30,f5h5 d8d4 g1h1 d1f1,1053,al en gr mt
14yyQ,r3k1r1/pp3p2/2pq1n1p/3p4/1P1P4/P1NBPbP1/2Q2P2/2R2RK1 w q - 0 20,d3e2 g8g3 f2g3 d6g3,1098,mt op
41iju,5K2/R6P/3k3r/2p2p2/2Pb4/8/8/8 b - - 3 49,f5f4 a7a6 d6e5 a6h6,1057,en sp
L7mDt,r1b2rk1/pppp1pp1/6qp/3B1n2/5P2/1PP5/PBQN1P1P/1R3RK1 w - - 1 17,g1h1 f5g3 f2g3 g6c2,1014,ab
IwoYB,4r3/p2k2pp/1p2pqp1/3PR3/2PQ4/8/P5PP/6K1 b - - 1 27,e6d5 d4d5 d7c7 e5e8 f6a1 g1f2,1083,al en ve
BVrHZ,N2k2nr/pp4pp/3p1p2/6n1/3PP1b1/6P1/PPP2KR1/R1Q2B1q w - - 0 15,c1f4 g5h3 f2e3 h3f4,1051,ga
09qL5,8/2p1rpk1/1pp3p1/4n3/2PN3P/1P4R1/P5PK/8 b - - 10 41,c6c5 d4f5 g7f6 f5e7,1054,en fe
KwgEp,r4nk1/5rp1/4p2p/p1ppPp2/P4P1P/2Q1PR2/q1P3P1/2R2NK1 b - - 2 26,c5c4 c1a1 a2a1 c3a1,1037,ge
McIkk,r1b2rk1/2p2Npp/p7/1p2p3/4P3/P7/BPP3PP/2K2R2 b - - 0 17,c7c5 f7h6 g8h8 f1f8,1038,ab al en gr mt
D7GRG,r4r1k/ppp1q1pp/3pB3/2b5/4nN2/1P3Q2/P1P2PPP/R4R1K b - - 2 16,e4d2 f4g6 h7g6 f3h3 e7h4 h3h4,1062,mt op
H8plj,3r1k2/7R/3PKp1p/4n1p1/4P3/7P/8/8 b - - 10 60,h6h5 h7h8 f8g7 h8d8,1090,en sp
05ykT,1k6/2pr1p2/6p1/p3P2p/P2PqP2/Q5P1/1PPR2P1/1K6 w - - 9 30,a3c5 e4e1 b1a2 e1d2 c5b5 b8c8,1025,en ga ve
IdYTy,5q2/1Q5k/p4rpp/1p6/8/4R3/P5P1/7K b - - 1 38,f8f7 e3e7 f6f1 h1h2 f7e7 b7e7,1013,en fe
8CY9t,6k1/pp3pb1/2p3bp/3p1pPP/5N2/2P2B2/PP3P2/6K1 b - - 0 27,g6h7 g5g6 f7g6 h5g6 h7g6 f4g6,1026,en ge
60jF3,1k3r2/pp3pp1/5n1p/Q2Rq3/1P6/P6P/6P1/2R3K1 b - - 0 29,e5d5 a5c7 b8a8 c7c8 f8c8 c1c8,1056,en gr mt op
FwoVF,r4k2/7R/6p1/4B3/p2P4/6P1/r4P1P/5K2 b - - 0 33,a4a3 h7h8 f8f7 h8a8,1099,en sp
BjXP3,r1bb1r1k/3n1p1B/p1q4p/3p1Npn/1P1P4/2N2PB1/2Q3PP/R4R1K b - - 9 24,h8h7 f5e7 c6g6 e7g6,1099,ab
EIcoX,8/8/1k5p/1p2R1p1/1K3r2/5P2/6PP/8 w - - 6 45,e5e4 f4e4 f3e4 b6c6,1086,en ve
1gn3j,r1b2k1N/pppp2pp/2n2q2/4pQ2/2B1P1n1/3P4/PPP2bPP/RNB1K2R w KQ - 0 10,e1e2 c6d4 e2d1 d4f5,1042,ga
9ttgY,6k1/pp3pp1/2b5/6r1/2B5/1P3P2/P1P2K2/3R4 b - - 2 33,g5f5 d1d8 g8h7 c4d3,1056,en fe
Kl7lh,r4rk1/ppp2ppp/3p1q2/4p3/4P3/Q1PPBPPb/P3N2P/R3K2R w KQ - 1 15,e2g1 h3g2 h2h4 g2h1,1088,ge
KB7l2,2k2r2/1p3q2/p3p3/P2pP1p1/2p3Q1/2P5/2P3PP/R5K1 w - - 2 25,g4g5 f7f2 g1h1 f2f1 a1f1 f8f1,1018,en gr mt op
4RK2B,5rk1/pp2ppbp/3p2p1/7P/1n1NP1b1/2Q1B3/qPP5/2KR1B1R w - - 0 17,c3b4 a2a1 c1d2 a1d1,1056,sp
EqnZi,r4rk1/1p1b1ppp/p4n2/8/P7/1PqB1QP1/2P2P1P/R3R1K1 b - - 1 19,d7c6 d3h7 f6h7 f3c3,1041,ab
3E8xL,3r2k1/2R5/p4p1p/1p3p2/4pN2/PP2K2P/1P1r1PP1/2R5 w - - 2 35,f4e6 d8d3 e3f4 d2f2,1043,al en mt
EoIfp,8/8/8/8/6p1/8/5KPk/8 b - - 7 61,g4g3 f2f3 h2g1 f3g3,1019,en ve
1Rkww,r7/pp6/4Pq2/3Q1b1k/8/P4P2/5R1K/6R1 w - - 6 34,e6e7 f6h4 h2g2 h4h3,1090,en ga mt
CC8cz,3r2k1/pp2qpp1/2p4R/8/4N1Q1/2P5/Pb4P1/7K b - - 0 27,b2c1 e4f6 e7f6 h6f6,1024,en fe
C3J7h,rn1qk2r/p1p2ppp/1p2pn2/8/2pPb3/P1B1P3/1P1Q1PPP/R3KBNR w KQkq - 0 10,f1c4 e4g2 f2f3 g2h1,1092,ge
6XFwD,r1b3k1/6pp/2p1p3/p1NpP3/Pn1P4/8/3qBQK1/5R2 b - - 1 31,c8a6 f2f7 g8h8 f7f8 a8f8 f1f8,1074,gr mt op
I3VCh,r1bq1rk1/pp4p1/2p1p1N1/5p2/3P3R/P2Q3P/6P1/6K1 b - - 3 22,d8f6 h4h8 g8f7 h8f8,1023,sp
6WQQn,5r1k/5pp1/R6p/8/P2p4/1BrQ3P/1qP3P1/5R1K w - - 1 36,d3d4 c3h3 g2h3 b2d4,1052,ab
IaQcb,8/8/6K1/2k2p2/1p4nP/1P4P1/2N1p3/8 w - - 0 47,g6f5 g4e3 c2e3 e2e1q,1083,al en
5Os4U,8/2p3pp/3kpp2/1P6/2K2P1P/4P3/6P1/8 b - - 0 32,e6e5 f4e5 d6e5 c4c5,1095,en ve
8OteH,2k1r2N/ppp3pp/2n5/8/3P1qn1/2B2Q2/PPP3PP/R3K2R w KQ - 1 16,e1d1 g4f2 f3f2 f4f2,1089,ga
BcRSR,r3qr2/pp2npbk/2n1b1pp/2p1p3/2P1P2Q/1PP2N2/P4PPP/RNB2RK1 b - - 2 14,f7f5 f3g5 h7g8 g5e6,1030,fe
CmLU4,5rk1/5ppp/p3p3/8/1PR5/P3P1P1/1R3KBq/8 b - - 0 34,h7h5 c4h4 h2h4 g3h4,1075,en ge
G91rE,3r3r/pR4pp/2k5/8/1bB5/2n5/P4PPP/RNB3K1 w - - 1 17,b7b4 d8d1 c4f1 c3e2 g1h1 d1f1,1078,al fe ga gr mt
94pLd,rn1q1rk1/p4bbR/1p6/3p1pN1/2P1pPp1/1P2p1P1/P2NB1P1/R4K1Q b - - 1 19,d8f6 h7h8 g7h8 h1h7,1047,mt op
29gMT,r4k2/p6R/6p1/8/3Bn3/3b2P1/PP3PP1/6K1 b - - 0 26,a7a5 h7h8 f8f7 h8a8,1087,en sp
6q39x,r2q1rk1/4pp2/p5Np/1pp5/5NQ1/b2P3P/2b2PP1/5RK1 b - - 0 21,d8c8 g6e7 g8h7 e7c8,1093,ab ga
JfYMh,8/8/p7/P7/6k1/3PKp2/8/8 w - - 2 51,d3d4 g4g3 d4d5 f3f2 e3e2 g3g2,1078,en ve
L4zTM,6k1/8/2p4b/8/1pP3PK/pP3P2/P7/8 b - - 1 42,g8g7 g4g5 g7g6 g5h6,1074,en ge
6TwQk,4r2k/5Qnp/6p1/p2pp2P/6P1/1P4q1/2P2R2/5K2 b - - 3 31,g3g4 f7f8 e8f8 f2f8,1034,en gr mt op
KtUIt,2k5/R6P/p2p2K1/Pp1Bb3/4P3/8/8/6r1 w - - 5 49,g6f7 g1g7 f7f8 g7a7,1041,en sp
99rWG,4rr2/Pk1b1ppp/Bpp1p3/8/3P4/8/5PPP/R4RK1 b - - 2 24,b7a7 a6c8 a7b8 c8d7 e8e7 d7c6,1093,ab en
5MGcD,r1b2rk1/p1p2ppp/2p2n2/2N5/3Pp3/1P6/PqPQ1PPP/R3KB1R w KQ - 4 13,d2d1 b2c3 d1d2 c3a1,1095,al
1oP8g,8/3N2k1/4p1P1/5p1K/4nP2/8/8/8 b - - 20 65,e4f6 d7f6 g7f6 h5h6,1096,en ve
7gK22,r1bq1r2/pp3p1k/3p2pp/2pPb3/4P3/2NBQ3/PP3PPP/R4RK1 w - - 0 16,f2f4 e5d4 e3d4 c5d4,1068,fe
GZDz3,8/8/1p6/p1p1k3/2P1P3/PP6/n1K5/3B4 b - - 21 60,e5e4 c2b2 a2b4 a3b4,1085,en ge
Dl5og,4rr1k/5p1p/p2p1p2/4qP2/1ppn2Q1/8/PPP2PPP/3R1K1R w - - 4 23,g4d4 e5e2 f1g1 e2e1 d1e1 e8e1,1096,en gr mt op
G0ztr,1r1q3k/1p2bp2/pN1p3p/3Pp3/4Pp2/1Q3N1r/PP2BK2/2R1R3 w - - 2 26,e1h1 e7h4 f2f1 h3h1 f1g2 h1c1,1054,sp
3Sqk1,3R4/p4r2/1pB2k1p/8/8/7P/6P1/6K1 w - - 2 36,g1f2 f6e7 f2e2 e7d8,1051,ab en
2Fkeq,r1b3k1/ppp2ppp/1b1q4/8/2B1Q3/3N4/PPnP1PPP/R1B3K1 b - - 0 14,c2a1 e4e8 d6f8 c4f7 g8h8 e8f8,1096,al mt
MUKJO,r3k2r/p3pp2/1p1p4/1PpP4/P1P1PPqp/2QB4/5K2/R7 b kq - 1 27,h4h3 c3h8 e8d7 h8a8 g4f4 f2e2,1086,en sp ve
07CmO,3q1rk1/pp2bppp/2rp1n2/1N2n3/2P2B2/1P3PP1/P5BP/R2Q1RK1 w - - 1 16,b5a7 d8b6 g1h1 b6a7,1094,ga
EzOMC,2kr1b1r/1ppqnppp/p1n1p3/1B1pNb2/Q2P1B2/2P1P3/PP3PPP/RN2K2R b KQ - 1 9,a6b5 a4a8 c6b8 e5d7,1001,fe
0ajeb,r3k2r/pp1n1p1p/1qpb1p2/4pb2/3P4/P1B2N2/1PPQ1PPP/1R2KB1R b Kkq - 2 13,e8c8 c3a5 b6a5 d2a5,1029,ge
3fgM6,5r2/3P2kp/4Q1p1/6B1/1p6/8/P1q3PP/3R2K1 w - - 3 31,e6d6 c2f2 g1h1 f2f1 d1f1 f8f1,1052,en gr mt op
LVD3Z,2b1q2k/5rp1/2p2p1p/2B1p2P/1PPpP1P1/2rP1Q1K/6R1/R7 w - - 11 37,a1a8 c8g4 h3g4 e8a8,1074,ab
0cHDp,k5r1/P2b1p2/4p3/4P2P/4q3/P3B1b1/4NP2/1RR3K1 w - - 0 32,e2g3 g8g3 f2g3 e4e3,1078,al
Kk9fp,8/5pkp/p7/1p1Q4/q2P3P/2P5/P4PP1/6K1 w - - 0 23,d5b3 a4b3 a2b3 a6a5,1061,en ve
FvpZE,r4rk1/pp1q2pp/6p1/2bp2B1/4R3/2P5/PP1NQPPP/R5K1 b - - 0 17,d5e4 e2c4 g8h8 c4c5,1090,ga
EOSsl,8/6kp/8/r7/N4PP1/7P/1n6/R6K w - - 3 46,a4b2 a5a1 h1g2 a1a2 g2g3 a2b2,1004,en fe
3Vj5Z,r1b2r2/pp3p2/5knQ/3qp3/2B4N/3PP2P/PPP3P1/6K1 w - - 0 18,c4d5 f8h8 h6h8 g6h8,1069,ge
FtMkC,3rr2k/pp2qppp/2n3b1/8/5B2/1BP3Q1/PP3PPP/R4RK1 w - - 15 20,f1d1 d8d1 a1d1 e7e1 d1e1 e8e1,1090,gr mt op
8J5jE,2br1k2/1p1R1ppQ/p1p1p2p/2q1P2P/8/6P1/PPB2P2/3R2K1 b - - 0 27,d8d7 h7h8 f8e7 h8c8 d7d1 c2d1,1078,en sp
1pJoi,2r2rk1/p1qn2pp/1pB1p3/1b1P1pB1/1b6/4PN2/PPQ2PPP/2R3KR b - - 0 17,e6d5 c6d5 g8h8 c2c7 c8c7 c1c7,1093,ab
084gV,6k1/p5p1/1n6/2Q5/2Pp2qp/3P1NN1/P5K1/8 w - - 0 41,c5d4 g4g3 g2h1 g3f3,1011,al en
GxN7u,8/1p6/1p2k3/8/PP2Kp2/5Rr1/8/8 w - - 3 50,e4f4 g3f3 f4f3 e6d5,1071,en ve
0gaMj,r3k2r/pp1nqppp/2p2n2/3p2N1/3P2b1/2PBb3/PPQN1PPP/R4RK1 w kq - 0 12,f2e3 e7e3 g1h1 e3g5,1012,ga
9Fp3L,3r1k2/p4p2/1nB4p/8/5P2/1p4P1/P6P/2K1R3 w - - 0 28,a2b3 d8c8 c1d2 c8c6,1055,en fe
IKikp,2rr2k1/1b1p1pp1/ppq1pn1p/1N6/2P1P3/4QP2/PP2B1PP/2RR3K b - - 1 17,a6b5 c4b5 c6c1 d1c1 c8c1 e3c1,1070,ge
Llc5K,2r3k1/4Q1pp/p3p3/P2pP3/8/2q5/6PP/5R1K b - - 1 27,c3e5 e7f7 g8h8 f7f8 c8f8 f1f8,1024,en gr mt op
3W6RU,8/5r2/8/4k3/8/p2K2PP/R4P2/8 w - - 1 48,a2a3 f7f3 d3e2 f3a3,1051,en sp
KMdaW,r2q1rk1/1p3p1p/p1bp2pb/2p5/4Nn2/3P1N1P/PPP2PPB/R2QR1K1 w - - 2 15,d1d2 f4h3 g2h3 h6d2,1091,ab
En3KO,r2qkbnr/pp2pppp/2n5/1B1p4/Q2P2b1/2P2N2/PP3PPP/RNB2RK1 b kq - 3 10,g4f3 b5c6 b7c6 a4c6 d8d7 c6a8,1064,al
Lpvas,2r3k1/3q1pp1/1B5p/R3P3/1p6/3b1NP1/PP1Q1K1P/8 w - - 4 37,b6d4 c8c2 d2c2 d3c2 a5a8 g8h7,1074,fe ve
53xMq,r4rk1/pp3pp1/4N1bp/2qpn3/6Q1/2P1P1P1/PP3PBP/R4RK1 b - - 0 16,f7e6 g4e6 g8h8 e6e5,1029,ga
Ju1hk,6k1/1pp1n1pp/p2r4/4Np2/P7/1PPR1P1P/4nKP1/1N6 b - - 0 31,d6d3 e5d3 e2f4 d3f4,1004,en ge
H3iF8,8/2P1Rpk1/4p1pp/4P3/8/2P5/p1q2PPP/Q5K1 w - - 2 41,c7c8q c2b1 a1b1 a2b1q,1041,en gr mt
1dn1m,8/5k2/4r2p/8/2P4R/4pP1P/P3K1P1/1b6 w - - 1 42,a2a3 b1d3 e2d3 e3e2,1021,en op
GVhjg,6k1/8/7p/1P4p1/3RK3/3P4/5P2/7r w - - 1 44,d4b4 h1h4 e4f5 h4b4,1009,en sp
G3t3H,8/6pk/5rnp/3p1Q2/2pP2PP/2P5/2P2PK1/8 w - - 1 47,f5d5 g6f4 g2f3 f4d5,1011,ab en ga
7xLMH,Rr6/1P2k3/2K3p1/6p1/5p2/4P3/8/8 b - - 0 47,f4e3 a8b8 e3e2 b8e8 e7e8 b7b8q,1070,al en
1DPs1,6k1/1p2qpp1/3p4/p7/2P4p/Pr5P/5QP1/4R2K b - - 3 35,e7g5 e1e8 g8h7 f2c2 g7g6 c2b3 g5c1 h1h2,1053,en ga ve
80uhp,r1b1k1nr/1pQp1ppp/3b1q2/p7/8/4P3/PPP2PPP/RNB1KB1R w KQkq - 1 8,c7c3 d6b4 c1d2 b4c3,1040,fe
1Nq4w,2rq1rk1/1bn2ppp/p2p1b2/1p2n3/1P2PNQ1/1B1PB2P/2P3PN/1R3RK1 w - - 5 19,g4g3 f6h4 g3h4 d8h4,1071,ge
EKJJU,5rk1/1p4p1/p6p/8/P2Qb3/8/q4PPP/4R1K1 w - - 0 34,d4e4 a2f2 g1h1 f2f1 e1f1 f8f1,1044,en gr mt op
5aaZY,3b4/5pp1/k3p2p/1pp1P3/4PP2/1PK2NP1/6P1/8 w - - 5 39,f3e1 d8a5 c3c2 a5e1,1049,en sp
7vgiN,5rk1/6p1/3p1p1p/1p1P1P2/1Pp3Pq/2PnQ1NP/3B2K1/8 b - - 9 35,h4g5 e3e6 g8h7 d2g5,1079,ab en
FXHgH,r1rn4/4k1p1/p3pp2/qp1p4/3P1P2/PQ1bP2P/1P2BK2/2RR4 w - - 0 24,e2d3 c8c1 d1c1 a5d2 d3e2 d2c1,1020,al ga
EDhqQ,8/1p3kp1/p1b2r1p/3p4/8/P1P1R1PP/1P2B3/6K1 w - - 2 28,e2f3 d5d4 f3h5 g7g6,1062,en ve
72QrC,2r3k1/pp2R1pp/5p2/3p4/2rP4/5P2/Pq3BPP/R2Q2K1 w - - 0 24,d1e1 c4c1 e1c1 c8c1 a1c1 b2c1,1035,fe
0nOAY,rnb1r1k1/pp3ppp/2pb4/3p4/3P2Pq/2N1B2P/PPPQNPR1/2K4R b - - 2 15,b8d7 e3g5 h4g5 d2g5,1030,ge
6GsmH,4r1k1/Q5pp/7b/8/N2p4/1P6/P4RK1/4q3 b - - 2 38,d4d3 a7f7 g8h8 f7f8 e8f8 f2f8,1087,en gr mt op
A7tiF,r3nrk1/3b1pq1/p1np2p1/1pp2p2/4P3/2PP4/PP2B2R/RNBQ2K1 b - - 1 19,e8f6 c1h6 g7h8 h6f8,1056,sp
8wzEr,r2q1rk1/ppp2pp1/3b3p/8/6b1/1P2BN2/1PPQ1PPP/R4RK1 w - - 1 15,d2d5 d6h2 f3h2 d8d5,1091,ab
A2aoE,7R/8/5r1p/pp1Rn1p1/1kp1P1P1/7P/PP4QK/4q3 w - - 6 43,g2d2 e1d2 d5d2 e5f3 h2g2 f3d2,1096,al en ga
DCoVh,5r2/p2k4/1b6/3pBrp1/1P5p/P4P1P/2P3PK/3R1R2 w - - 0 27,d1d5 d7e6 c2c4 f5e5 d5e5 e6e5,1062,en ve
L3Kox,r7/1n6/1p1p1qpk/p2Pp2p/1PP1P3/6RQ/3bBNPP/6K1 b - - 7 32,a5b4 f2g4 h6g7 g4f6,1077,fe
JwlXs,r2qkbnr/pQp2ppp/4b3/2nP4/4p3/6P1/PP1PPPBP/RNB1K1NR w KQkq - 1 7,b7c6 e6d7 c6a8 d8a8,1028,ge ve
294VG,r1b2rk1/1p1pbq2/p3p2p/2p1R3/2P1n2p/1P6/PBQP1PPP/4RBK1 w - - 0 18,e5e4 f7f2 g1h1 f2f1 e1f1 f8f1,1086,al gr mt
5PUJu,1nrr2k1/1p2bppb/1p2p2p/1B1p3P/3P2P1/2P2PB1/PP1N4/R3K2R w KQ - 1 22,e1c1 c8c3 b2c3 e7a3,1097,mt op
K5iK1,8/pb4k1/1p2q1pQ/8/2P1p1N1/1P1p2PP/P7/6K1 b - - 1 34,g7f7 h6h7 f7e8 h7b7,1090,en sp
4PEjX,4r1k1/p4pp1/1p5p/2p5/2NpN3/P2Pn3/1P5P/4R2K b - - 3 29,e3c4 e4f6 g7f6 e1e8 g8h7 d3c4,1062,ab en
8lkhh,4k3/1pp1r2p/p1b2Qp1/8/2P3P1/PP5P/5K2/8 w - - 1 37,b3b4 e7f7 f6f7 e8f7,1075,en fe
Jmd52,1rb1kb2/3p1p1r/p6p/qp1QPp2/2p5/2N2N2/PPP2PPP/R4RK1 w - - 1 17,f3d4 c8b7 d4f5 b7d5,1030,ge
Mv0jZ,2r2rk1/1pq5/p3pp1Q/5p2/3P1P2/8/PP4PP/1K2R2R w - - 3 26,e1e6 c7c2 b1a1 c2c1 h1c1 c8c1,1060,en gr mt op
J3cLx,8/p5R1/1b1p2p1/1P1k3p/P7/7P/r3B3/5K2 w - - 0 43,g7g6 a2a1 f1g2 a1g1 g2h2 g1g6,1005,en sp
LXsFR,r2q2k1/1pp3pp/p1n1pr2/3p4/3Pn3/2PQP3/PP4PP/RN2BRK1 w - - 0 14,e1h4 f6f1 d3f1 d8h4,1029,ab
5P9pD,r5k1/1p4p1/8/p2P3p/2P5/1K6/PP2q3/R5Q1 w - - 0 34,a2a4 e2d3 b3a2 d3c4,1081,al en
ILn3U,r1b4r/p5pp/2pqkb2/1p1nP3/4QP2/P1N5/BP4PP/1RB1n1K1 b - - 0 18,d6c5 c1e3 c5e3 e4e3,1048,fe ve
5tTPC,r1b1k1nr/pp1p1ppp/8/4q3/1b2P3/2N5/PP3PPP/R1BQKB1R w KQkq - 0 9,f1d3 b4c3 b2c3 e5c3 c1d2 c3d3,1094,ga
Jc6o7,5k2/2R3pp/3p1p2/4p1N1/1r2P3/3n3P/5PP1/6K1 w - - 0 27,g5h7 f8g8 h7f6 g7f6,1071,en ge
BBc5U,3r2k1/p4ppp/4R3/1Ppn2q1/8/2P2QbP/P5P1/5R1K b - - 0 30,f7e6 f3f7 g8h8 f7f8 d8f8 f1f8,1083,en gr mt op
HQ2OZ,rn3rk1/pp3ppp/2pbpq2/8/3P4/P4N2/1PP2PPP/R1BQ1RK1 b - - 7 12,f8d8 c1g5 f6f5 g5d8,1073,sp
7sOld,6k1/p5p1/2p5/3pP2p/3P3q/2P2pRb/P4P2/2Q4K w - - 0 32,c1g5 h3g2 h1g1 h4h1,1078,ab en mt
Duo3c,1k5r/ppp2p2/2p5/8/4PN2/P2PP1Q1/1Pq3P1/R5K1 w - - 0 26,g3f2 h8h1 g1h1 c2f2,1046,al en
1LLgu,7r/5pbp/4p1k1/1Q1b2B1/2PP2PP/5P2/4qRK1/8 b - - 4 33,d5f3 g2g3 e2f2 g3f2,1081,ve
7MYZu,2r1r1k1/1b3pp1/p3p1p1/6PP/3Pq2Q/5N1R/PPp4P/2R3K1 w - - 1 29,h5g6 e4e3 g1f1 e3c1,1080,ga
GRrsB,5rk1/1Rp2Qpp/5b2/8/2BP4/2q4P/P4PP1/6K1 b - - 0 27,f8f7 b7b8 f6d8 b8d8,1007,en fe mt
6w4F5,6b1/8/p1p2PP1/1p6/2n5/P5K1/1Pk5/2B5 b - - 0 42,c2c1 f6f7 g8f7 g6f7,1075,en ge
EwOY1,5r1k/6bp/p3p1p1/1p2P3/3PQ3/P1P5/q2B2PP/4R1K1 w - - 4 32,d2c1 a2f2 g1h1 f2f1 e1f1 f8f1,1014,en gr mt op
HXORh,3rk2r/1R1n1ppp/2p1p3/p1p1P3/P3p3/B1P1P3/5PPP/3R2K1 b k - 1 18,d7e5 d1d8 e8d8 b7b8 d8c7 b8h8,1068,al en sp
9nDEy,rnb4r/ppk2Npp/3Np3/b2pP3/3P1P2/B7/P5PP/n1K2B1R b - - 0 16,h8f8 d6b5 c7d7 a3f8,1068,ab
I4TJG,r1b1k2r/pp1pbpp1/2pQ1n1p/5P2/2B5/2P5/PPKB1qPP/RN2R3 b kq - 9 17,f2f5 c4d3 f6e4 d3e4 e7d6 e4f5,1085,ab fe ve
2CKja,r2qk1nr/pp3ppp/1n2p3/4Pb2/1bBB4/2N2N2/PP3PPP/R2Q1RK1 b kq - 0 11,b6c4 d1a4 d8d7 a4b4,1054,ga
JL5Ci,8/6pk/2p4p/2P5/p1P5/B3KPP1/2r5/8 b - - 3 40,c2c4 e3d3 c4c5 a3c5,1023,en ge
Lm4Y1,6k1/2q2ppp/pp2n3/2pQP3/8/1P4PP/3N1P2/6K1 b - - 0 28,e6d4 d5a8 c7b8 a8b8,1005,en gr mt
JNo5v,2rnkb1r/1p3p1p/p4p2/4pb2/8/4B3/PPPN1PPP/2KR1B1R w k - 4 14,c2c3 c8c3 b2c3 f8a3,1086,mt op
1kZXi,6k1/2p3pp/q1p3r1/2Pp2B1/1p1PpP2/1K2Q3/3N4/3R1R2 w - - 4 37,d1c1 a6a3 b3c2 a3e3,1064,sp
6lmQW,8/8/p2rk2p/1bp1n1p1/2p1B1P1/2B1P2P/1P2K3/5R2 b - - 4 41,b5c6 e4f5 e6e7 c3e5,1080,al en
0FTQP,3k4/4P3/3P1K2/8/8/7b/8/8 b - - 0 64,d8d7 f6f7 h3e6 f7f8 d7d6 e7e8q,1060,en ve
7EMeu,1r5r/4kn2/2Q1pp2/b1Pp3p/7P/4BN2/2P2PP1/5K2 w - - 0 26,f3d4 b8b1 f1e2 b1e1 e2f3 f7e5 f3f4 e5c6,1066,ga
5krw7,rnb3k1/p6p/5r2/2pq1pp1/8/3BPP2/PPP1Q2P/R4RK1 b - - 1 18,b8d7 d3c4 d5f7 c4f7,1052,fe
HaeaZ,4q3/rpQ2r1k/2p1p2p/p1R2ppP/3P4/1P2P3/P4PP1/2R3K1 w - - 4 31,c7b6 a7a6 b6a6 b7a6,1035,en ge
4KS3i,4q1k1/p2p2pp/bp1QNp2/2rP4/5P2/2P5/P5PP/2R3K1 w - - 4 24,e6c5 e8e3 g1h1 e3c1,1017,en ga gr mt
HDqbw,2R2nk1/5ppp/p4n2/1p6/1P6/P1N1P2P/2r2PP1/6K1 b - - 0 28,f6d5 c3d5 c2c8 d5e7 g8h8 e7c8,1068,en ga op
CmDwE,8/8/7R/p7/8/r4Pk1/4K3/8 b - - 0 49,a3f3 h6g6 g3f4 g6f6 f4e5 f6f3,1068,al en sp
CZCeF,r6r/1pq2knQ/5bpB/p1PRp1p1/2B5/P7/1P3PK1/7R b - - 2 31,h8h7 d5d7 f7e8 d7c7,1039,ab
2I0ls,8/7N/2pk2p1/6P1/3n1K1P/8/8/8 w - - 0 59,h7f8 d4e6 f8e6 d6e6 f4g4 c6c5,1050,en ve
60rZB,r1b1r1k1/5pp1/p3p2p/8/3p1PN1/3BQKP1/Pq4P1/R6R w - - 0 24,e3e4 c8b7 e4b7 b2b7,1030,fe
8UeVt,r1b4k/1p2brpp/1q2p2B/p3Pp1B/4p2P/2P3Q1/PP3PP1/1R2K2R b K - 5 19,g7g6 h5g6 f7g7 h6g7,1095,ge
4yif0,2r4k/p4Q2/7p/4pbp1/1q1Pp3/2N1P3/5PPP/R5K1 w - - 0 30,a1a7 b4b1 c3b1 c8c1,1028,en gr mt op
1XIOM,8/4BQbk/2p5/4PK2/3P2P1/2Pq4/1P6/8 w - - 5 63,f5e6 d3c4 e6d7 c4f7,1016,al en sp
02UFP,r1b3k1/pp3rpp/8/2ppp1B1/3n3P/P1qB2Q1/2P2PP1/1R1K3R b - - 1 18,c5c4 d3h7 g8h7 g3c3,1097,ab
AJcyH,r3k2r/p2qb1pp/2pn1p2/2pp2B1/8/3P4/PPP1QPPP/RN2R1K1 w kq - 0 14,e2h5 g7g6 h5f3 f6g5,1026,ve
3ZwTM,8/3n1ppk/N6p/1P6/P1r5/3p1P1P/6P1/R6K w - - 0 53,h1g1 d3d2 a1d1 c4c1 g1f1 c1d1,1085,en fe
6vfjQ,8/8/p7/8/P4K2/1P1p1P2/1k1p4/3B4 w - - 1 49,f4e3 b2c1 e3d3 c1d1,1018,en ge
BmqPu,3r2k1/ppp2ppp/5b2/8/5B2/8/PPP3PP/2K2B1R w - - 0 15,f4c7 f6g5 c7f4 g5f4 c1b1 d8d1,1032,en gr mt
2HNpw,6k1/1r3ppp/p7/3N4/q2QP3/5P2/P1r4P/4R1K1 b - - 9 38,a4a2 d5e7 b7e7 d4d8 e7e8 d8e8,1064,en ga mt op
G3iYR,3k3r/6bp/3p2p1/1P1b1p2/P7/4BP2/3K2PP/2R5 b - - 0 30,d8e7 c1c7 e7e6 c7g7,1083,en sp
HP3Ot,r1b1k2r/pp1p1ppp/2n5/q1bQP3/8/5N2/PPP2PPP/R1B1KB1R w KQkq - 1 9,c2c3 c5f2 e1f2 a5d5,1083,ab
GhIuQ,8/7p/1p2k1p1/2p2R2/1PKb2P1/8/6P1/8 w - - 0 46,f5d5 b6b5 c4b5 e6d5,1088,al en
4P9wz,8/1p6/p4k2/5p1P/8/1P1K4/P7/8 w - - 1 44,d3e3 f6g5 h5h6 g5h6 e3f4 h6g6,1099,en ve
3tlFs,6k1/6pp/2r5/8/3p1P1P/2bB1R2/6PK/8 b - - 1 32,c6e6 d3c4 g8f8 c4e6,1099,en fe
Jyhb5,3r4/ppR1b1pp/4kp2/4p3/4r3/4B1PP/PP2KP2/7R b - - 1 21,e4b4 c7e7 e6e7 e3c5 e7e6 c5b4,1187,al en ga op
FBbGM,5rk1/4rp2/p7/1p3R2/2p5/2P3K1/PP4P1/5R2 b - - 0 36,e7e2 f5g5 g8h7 f1h1,1129,en mt
KPewK,6k1/1p1r3p/p1r2P1R/8/1Pb5/P2B2B1/2P3PP/6K1 w - - 1 36,d3f5 d7d1 g1f2 d1f1 f2e3 f1f5,1182,en sp
KoGXt,8/8/2p5/2P5/6P1/4pk2/3r4/4RK2 b - - 0 42,d2g2 e1e3 f3e3 f1g2 e3f4 g2h3 f4g5 h3g3,1162,al en ve
HKTqe,r3k1nr/b1pbqppp/3p4/nQ1P4/4P3/5N2/PP3PPP/RNB2RK1 w kq - 1 13,b5a5 a7f2 f1f2 a8a5,1145,ab
C0dJL,r1b2rk1/1pqn1Np1/p3p1Q1/3pP3/8/8/PPP3PP/R4RK1 b - - 6 23,d7e5 f7h6 g8h8 f1f8,1186,ab al fe mt
G8RiC,8/pp3k1p/4p1N1/6B1/1b3P2/1B3R2/Pn4PP/3r2K1 w - - 1 24,f3f1 b4c5 g1h1 d1f1,1102,al gr mt
5rXNK,rn1qk2r/pp1bbppp/4pn2/1Ppp4/2P5/P5P1/1B1PPPBP/RN1QK1NR b KQkq - 0 7,d5c4 g2b7 a7a6 b7a8,1138,ge
FgOxJ,rn2k2r/2Rp4/5p2/4p1pp/2P4P/q2P2P1/3BPR2/3Q2K1 b kq - 0 19,g5h4 c7c8 e8e7 c8h8,1149,sp
GPc89,r1bqkb1r/pp1n1ppp/5n2/3Np1B1/3pP3/3P4/PP3PPP/2RQKBNR b Kkq - 3 8,f6d5 g5d8 f8b4 e1e2,1150,ve
A551c,8/5p2/pr3k2/6pP/4pnB1/1r3PK1/RPR2P2/8 w - - 0 42,c2c3 f4e2 g3h3 e2c3,1114,en ga
2wp0w,r6k/pb4pp/2n2r2/1p1Q1p2/2pP1P1q/2P5/PP1B3P/4RRK1 b - - 5 20,a8d8 d5d8 c6d8 e1e8 f6f8 e8f8,1137,ga gr mt op
9rKsZ,5r2/pk1p4/1pn1p3/5n2/1P2Q3/P3BKP1/2P2P1q/R4R2 w - - 6 29,f3e2 f5g3 e2d3 g3e4,1164,fe
Ihwwo,7k/6p1/1nK2p1p/1P6/8/8/8/8 b - - 4 49,b6a8 c6b7 g7g5 b7a8 g5g4 b5b6 h8g7 b6b7,1119,en ge
IUAgX,8/6r1/8/8/8/2k5/p2R4/N2K4 w - - 0 46,d2a2 g7g1 d1e2 g1g2 e2e3 g2a2,1160,en sp
H4ZWt,2r5/8/3R2p1/p2P1k2/1pP2p2/1P6/P7/5K2 w - - 1 43,d6c6 c8c6 d5c6 f5e6,1181,en ve
HZHqp,1k1r1b1r/pp1qnpp1/2nNp2p/3pP3/5QP1/5N2/PPP2P1P/R1B2RK1 w - - 5 16,d6f7 e7g6 f4g3 d7f7,1133,ab
8oOae,3R1bk1/4pp1p/6p1/2p3q1/1n6/r3PP2/1Q3P1P/7K b - - 3 25,a3d3 d8f8 g8f8 b2h8,1114,al en mt op
BUuPL,r3k2r/2q1bpp1/p1n1p3/Pp1pP1B1/1PpP2P1/2n2N1P/3Q1P2/R2BK2R w KQkq - 0 20,d2c3 e7b4 c3b4 c6b4,1165,fe
DHsFr,r4r2/pQp1k1p1/4b2p/4p3/2Bq4/3PR3/PPP2PPP/4R1K1 w - - 3 19,e3e5 d4f2 g1h1 f2f1 e1f1 f8f1,1198,gr mt op
4h0GS,r1b3kq/1p6/p5p1/3pppN1/3n1Q2/2NB1P2/PP3KP1/R7 w - - 0 24,f4g3 f5f4 g3h3 c8h3,1180,ge
74pWi,8/3k4/3PpB2/p3P2P/6R1/2r5/P1r5/3K4 b - - 10 48,c2a2 g4g7 d7c6 g7c7 c6b6 c7c3,1139,en sp
3Xo12,8/8/pk5p/4p1p1/K3P1P1/7P/1P6/8 b - - 4 50,a6a5 b2b4 a5b4 a4b4 b6c6 b4c4,1124,en ve
K7SwF,2r1k1r1/1bqnb3/p3pp1n/P1pp2P1/1p3P2/1N1P2Bp/1PPNB2P/R3QRK1 b - - 0 21,h6f5 e2h5 e8d8 e1e6,1119,ab
C7ybB,8/1R6/2pkn3/3p1p2/P7/5K2/1PP5/8 w - - 3 35,b7f7 e6g5 f3f4 g5f7,1148,en ga
5Z6rE,2kr4/1b3pp1/3bp3/p1pp1qP1/Pp1n1P2/1P1P4/2PQ1NB1/1RB2K2 b - - 0 23,e6e5 g2h3 f5h3 f2h3,1136,fe
9mdoK,8/p1pp2Qp/1p2k3/2b5/4n2q/8/PPP2PPP/RNB2RK1 w - - 1 14,c1g5 c5f2 f1f2 h4f2 g1h1 f2e1,1197,gr mt
4jAHo,4r3/p1q4p/2p3p1/3pkrQ1/4np2/1NP4P/PP3PP1/R3R1K1 w - - 2 26,g5h6 f5h5 h6h5 g6h5,1142,ge
MJKIk,8/1p5p/p1k2rp1/2P1R3/8/r5PP/6K1/1R6 b - - 4 34,a3c3 b1b6 c6d7 b6f6,1128,en sp
KoveI,1k6/pbp4p/1p6/1P4p1/8/P6B/1r4PP/4R1K1 b - - 3 34,g5g4 e1e8 b7c8 h3g4 b2b1 g1f2,1152,en fe ve
00Bul,rnbqk2r/pp3ppp/5n2/3pN3/2B5/2P5/P1PPQPPP/R1B1K2R b KQkq - 1 8,d5c4 e5c6 c8e6 c6d8,1191,ab
M0u36,r5k1/p5b1/2pB2p1/r5n1/3pP1p1/1P1P4/P1PN1P2/R4RK1 w - - 3 28,d6f4 g5h3 g1h2 h3f4,1181,ga
EmWKv,1R3nk1/5ppp/8/3PB3/1pr5/4Q1Pq/5P1P/6K1 b - - 7 31,h3f5 b8f8 g8f8 e5d6 f8g8 e3e8,1174,al en mt op
6uzQq,5r2/pp3qpk/2p1R1np/3n4/6Q1/6B1/PP3PPP/4R1K1 w - - 13 31,g3d6 f7f2 g1h1 f2f1 e1f1 f8f1,1198,gr mt op
90inH,rnb2k1r/ppp3pp/8/2b5/3q1P2/3P1Q1P/PP4PK/RNB2R2 b - - 0 14,c8f5 f3b7 f8f7 b7a8,1196,ge
F1Pyd,4k3/4bppp/3p4/4n3/4P3/N1P2K2/1P4PP/2B5 w - - 3 24,f3e3 e7g5 e3e2 g5c1,1147,en sp
1Vx8F,r2qkb1r/ppp2pp1/4b3/2n1P2p/4Q3/2P4P/PP1NBPP1/R1B1K2R w KQkq - 3 12,e2b5 c7c6 b5c6 b7c6,1147,ve
M3VLe,r4rk1/2q2pp1/2b1p2p/4P1b1/p1Q5/8/PPB3PP/R1B2R1K w - - 1 21,c1g5 c6g2 h1g2 c7c4,1168,ab
5eF3t,2r5/p1P2kpp/1p6/1P2B3/4P3/r7/5P1P/3R2K1 b - - 2 34,f7e7 e5d6 e7e8 d6a3,1190,en ga
Cd3mO,5rk1/1p3pp1/p1p3r1/3p1q2/P2PnB2/1PPQ3P/R4PP1/4RK2 w - - 4 30,f4e3 e4g3 f1g1 f5d3,1194,ab fe
DG9AK,4r1k1/ppb2ppp/2q1r3/2p1B3/2Q1N3/1PP5/1P4PP/4RR1K b - - 0 24,e6e5 c4f7 g8h8 f7f8 e8f8 f1f8,1195,gr mt op
0ZwiT,1n1q4/1pp2Q2/r4bpk/p2PP2p/1P5P/P3P3/6P1/3RK2R w K - 0 30,e5f6 a6f6 f7f6 d8f6,1122,en ge
5Ngfu,8/Q1p2pkp/5pb1/2bB4/1r6/1P4P1/P1q2P1P/3R1RK1 w - - 1 29,a7a6 c5f2 f1f2 c2d1,1132,al
8MQhW,4R3/8/4p2R/2Krkp2/8/6P1/4b3/8 w - - 7 61,c5c6 e2b5 c6b7 b5e8,1179,en sp
AMJYe,8/R7/p2k1r2/1p4K1/1P2P3/8/8/8 b - - 11 50,d6e5 a7e7 f6e6 e7e6 e5e6 g5f4,1141,en ve
GCO0Y,rn1qkb1r/ppp2pp1/5n1p/4p3/2B1P3/5Q2/PPPP2PP/RNB2RK1 w kq - 0 8,d2d4 d8d4 c1e3 d4c4,1138,ga
F05W6,6k1/ppp1npp1/4q2p/8/4P1N1/6Q1/PP1r1PPP/5RK1 b - - 3 23,e6e4 g4f6 g8h8 f6e4,1176,en fe
2Hsx7,r3Q3/3P1pkp/6p1/8/8/3q4/p4PPP/R5K1 w - - 3 38,e8a8 d3b1 a1b1 a2b1q,1164,en gr mt
LwZLo,r1b1kbnr/p1qp1p1p/2p3p1/2p1N3/4P3/2N5/PPPP1PPP/R1BQK2R w KQkq - 1 7,e5d3 c5c4 d3f4 c7f4,1139,ge
GMv4f,3rr3/1p3pk1/p5p1/3p2q1/2PQP1p1/8/P2R1PK1/7R b - - 1 35,g5f6 h1h7 g7h7 d4f6,1137,al en
JyMSc,r4rk1/pp1b2pR/2p5/5pN1/5n2/3B1P2/PPPK2R1/8 b - - 0 28,f4g2 d3c4 f8f7 c4f7 g8f8 h7h8 f8e7 h8a8,1130,sp
8A0cA,2k3r1/5p2/7p/K2R4/2P5/1P6/8/8 w - - 0 47,d5f5 g8g5 f5b5 g5b5 a5b5 h6h5,1134,en fe ve
E50ZK,3r2k1/1p1q1p1p/p1rbp1p1/8/P1P5/B2Q4/1P3PPP/3R1RK1 w - - 0 22,c4c5 d6h2 g1h2 d7d3 d1d3 d8d3,1198,ab
JGIOE,2r3k1/1p2q3/p2p1n1Q/4pr2/6p1/2P2NBP/PP3PP1/4R1K1 b - - 0 24,g4f3 h6g6 e7g7 g6f5,1157,ga
KGcZi,7k/6p1/1P5p/4p1q1/2Q1P2r/P4B2/5pPP/5R1K w - - 1 33,b6b7 h4h2 h1h2 g5h4,1149,al en mt op
IC7ze,4r1k1/1Qp2pp1/3p3p/4r3/qPPb4/4P3/5PPP/1R1R2K1 w - - 0 26,e3d4 a4d1 b1d1 e5e1 d1e1 e8e1,1188,en gr mt op
BQRgx,r3k2r/2qbbppp/p1nppn2/8/1p1NP1PP/2N1BP2/PPPQ4/1K1R1B1R w kq - 0 13,c3a4 c6d4 e3d4 d7a4,1176,ab ge
HUDLR,4k3/R3P3/5p2/6p1/p6r/8/1K6/8 b - - 3 48,h4h7 a7a8 e8e7 a8a7 e7d6 a7h7,1155,en sp
4wmpW,8/1Q5p/p1Rq2pk/3Ppp2/r7/7P/5PP1/7K b - - 2 37,a4a1 h1h2 d6d5 c6g6 h7g6 b7d5,1162,ab en ve
LyRud,8/2k1pr2/1pp1N3/p1r5/6K1/1P2R2P/8/8 b - - 1 44,c7b7 e6d8 b7c7 d8f7,1125,en ga
4y9Un,r5k1/p5p1/5n1p/3p4/1q6/3BP1B1/2R1KPPP/2R5 b - - 4 28,b4e7 c2c8 a8c8 c1c8 g8f7 c8c7,1152,fe
2picE,5rk1/p4q1p/3p2p1/2pP4/1pP5/1P2Q3/P5PP/4R1K1 w - - 1 32,e3e7 f7f2 g1h1 f2f1 e1f1 f8f1,1182,en gr mt op
3j5r4,r1b5/2Q1r1k1/pp3qpp/3P1p2/2P1p3/1P6/P1B2PPP/R4RK1 w - - 2 25,c7g3 f5f4 g3f4 f6f4,1145,ge
FR9EM,2kr4/1pp4p/p7/bq6/5Q2/4B1P1/PPP2P1P/2K2R2 w - - 1 24,f1d1 d8d1 c1d1 b5f1,1159,al en mt
KT1TS,2k5/p6r/1p2p3/4P3/1P1P2Pq/2PQ4/6pP/R5K1 w - - 0 33,d3g3 h4g3 h2g3 h7h1 g1g2 h1a1,1177,en sp
5md7W,6R1/8/1pn1pk2/p5p1/P4KPp/7P/1P6/8 w - - 0 48,g8g5 e6e5 g5e5 c6e5 g4g5 f6e6,1150,en ve
47Y2w,6k1/1R3p1p/3Np1p1/5r2/8/3NK3/r5PP/8 b - - 5 30,f5f6 b7b8 g8g7 d6e8 g7h6 e8f6,1136,en ga
IJXYA,1r6/2R2pNk/4pnpP/3p4/8/1p1P1P2/1K6/8 b - - 5 42,b8f8 g7e6 f8b8 c7f7 h7h6 f7f6,1189,en fe ga
FNyrl,r1b3k1/2pp2pp/p1n5/1p2p3/4N2q/2PPPQ2/PP4PP/5RK1 b - - 3 15,c8b7 f3f7 g8h8 f7f8 a8f8 f1f8,1147,gr mt op
2QntB,r1bqkb1r/1p1pnppp/p3p3/8/N2BP3/8/PPP2PPP/R2QKB1R b KQkq - 0 8,b7b5 d4b6 b5a4 b6d8,1187,ge
Gvw0n,2r1r1k1/ppq2ppp/8/3p4/3Q1PP1/5b1P/PPPR1R2/2K5 w - - 0 23,f2f3 e8e1 d2d1 c7c2,1165,al en mt
D7ceT,8/4p3/1pBb2k1/p2P4/P3P3/3K3r/1P3R2/8 w - - 5 36,d3d4 d6c5 d4c4 c5f2,1107,en sp
5EHNt,8/8/p7/1p2K3/8/8/P2pk3/7R w - - 1 46,e5e4 d2d1q h1d1 e2d1 e4d3 d1c1,1166,en ve
LoYDJ,8/6pk/6q1/p4r1p/7P/3Q2P1/PP1R1PK1/8 w - - 2 45,d2e2 f5f2 e2f2 g6d3,1190,ab en
0Y78G,5r1k/1pr3p1/p5qp/2Npn3/1Pb5/2P4P/3QBPP1/2R1R1K1 w - - 19 36,e2c4 e5f3 g1h1 f3d2,1175,fe
INjXD,7r/kpr5/5p2/2q1p3/3pBbP1/1R3Q2/PPP5/1K1R4 w - - 10 35,e4b7 c5c2 b1a1 c2c1 d1c1 c7c1,1174,gr mt op
2zRnG,5r2/p1k1bppp/4p3/1Q1pP3/2pP4/q1P5/P2B1PPP/5RK1 w - - 3 23,f1a1 f8b8 b5b8 c7b8,1180,en ge
KFtQ9,1q5k/6rp/p4Q2/P2p4/1p1Bp3/1NP2nPP/6BK/2R5 w - - 2 39,g2f3 b8g3 h2h1 g3h3,1192,al mt
Emd7y,8/8/1Q1qk3/8/2p5/4B3/5K2/8 w - - 7 70,b6b2 d6h2 f2f3 h2b2,1159,en sp
0RDAZ,8/2b4p/2Pk4/PK6/8/7P/8/8 b - - 0 49,h7h5 a5a6 c7b8 b5b6,1169,en ve
FgUYX,2r4r/1bNqbk1p/p2p2p1/4p1P1/1p2P2P/1Q3P2/PP6/K1R4R b - - 1 27,f7g7 c7e6 g7f7 e6c5 f7e8 c5d7,1170,ab
45Uu8,8/6pk/p1n4p/8/P4n2/B2R1N1P/r4PP1/6K1 w - - 6 34,d3c3 f4e2 g1h2 e2c3,1152,en ga
L1sgQ,r3q1k1/1pp2rp1/1b3n1p/pP1bN2P/P1BP1p2/B1Q5/5PP1/R4K1R b - - 4 25,f6e4 c4d5 e4c3 d5f7 e8f7 e5f7,1129,fe ga
I9rR6,1b2r1k1/p4ppp/1pp5/4q3/4nn2/1Q1N3P/PP4P1/2R1BRK1 b - - 1 29,f4d3 b3f7 g8h8 f7f8 e8f8 f1f8,1165,gr mt op
L7Vl3,5rk1/p4rpp/3b1n2/8/QP1q4/3p1P2/P2B2PP/RN3R1K b - - 1 19,d4a1 d2c3 a1c3 b1c3,1168,ge
Mrsz4,6k1/pbp3p1/1p1nrp1p/8/5BP1/2PP4/PP1N1PP1/R4K2 w - - 4 22,a1e1 b7g2 f1g2 e6e1,1159,al en
4bqny,7r/pkp5/1p5q/4Qp2/3P2p1/2P5/PP3PPP/4R1K1 w - - 7 29,e5f5 h6h2 g1f1 h2h1 f1e2 h8e8,1137,en sp
CS4jB,8/2k5/P7/K1P5/8/8/7P/5b2 b - - 2 48,f1a6 a5a6 c7c6 h2h4 c6c5 h4h5,1166,en ve
9V5Bw,2k1r3/ppp2ppp/8/4b3/3p4/P1PP1K1P/1P3PPq/R2QR3 w - - 3 22,c3d4 h2f4 f3e2 e5d4 e2f1 f4f2,1174,ab en mt
Ddozh,4r2k/2Q2p1p/6p1/8/2Bp1n2/1P6/2P2P1P/q1BKr1R1 w - - 1 40,g1e1 e8e1 d1e1 a1c1,1175,al fe mt
BpR7m,1k1r1b1r/2q3Rp/1p3p1P/1Bp1pP2/2Q1P3/1R6/PPP5/2K5 w - - 4 30,g7c7 f8h6 b3e3 h6e3 c1b1 d8d1,1186,gr mt
3qdYb,8/7p/p3pkp1/5p2/1P6/Pr5P/3K1PP1/R7 b - - 5 36,e6e5 d2c2 b3h3 g2h3,1147,en ge
HiEBm,5r1k/p1p3pp/3b4/3Q4/5q2/2NP4/PPP2PPP/R5K1 w - - 1 19,c3e4 f4h2 g1f1 h2h1 f1e2 h1a1,1192,en sp
Cp9mh,8/6p1/8/7p/2B2k2/4p3/2K5/8 w - - 2 49,c2d3 f4f3 c4d5 f3f2,1149,en ve
8cHjK,1n2n1k1/q4pb1/3pp1pp/2p5/4PP2/B1PP1N1P/Q3N1P1/6K1 w - - 0 25,a2b3 c5c4 b3b6 a7b6,1174,ab
HzLPe,r3r1k1/ppp2ppp/8/4P3/5P1q/P1PBPQ2/8/R4RK1 w - - 2 20,f3h1 h4g3 h1g2 g3e3 g1h1 e3d3,1147,ga
8MI8n,2r2rk1/q4ppp/p2Q4/1p6/8/5P2/PPB3PP/3RR2K b - - 0 21,c8c2 d6f8 g8f8 d1d8,1139,al en mt op
4lCSQ,2r1k2r/3b1pp1/p3qn2/Q5Bp/3NP3/P6P/2P2PP1/5RK1 b k - 1 27,e6e4 f1e1 e8g8 e1e4,1160,fe
1C11f,r1b4k/1pp1qBpp/r7/2n1Qp2/1pP5/1P3NP1/P3PP1P/3R1RK1 b - - 9 22,e7e5 d1d8 e5e8 d8e8,1148,gr mt
3d6id,4k2r/1p2bppp/p3pn2/3p4/P2P4/2rB4/1qPQ1PPP/RR4K1 b k - 1 15,c3d3 d2d3 b2a1 b1a1,1174,ge
ErG2B,r4rk1/ppp2ppp/2p5/8/3P3q/3QBPb1/PPPN2P1/R4RK1 w - - 2 13,f1f2 h4h2 g1f1 h2h1 f1e2 h1a1,1151,sp
GyTxk,8/2R1n1pk/b3pp2/p1N5/P7/3p3P/5PP1/6K1 w - - 0 34,c5a6 d3d2 c7d7 e7d5,1141,en ve
6I9Q4,r1b2rk1/pp2bppp/4pn2/3p4/1n1P4/PQ2P2P/1P1NKPPB/RBq3NR b - - 2 13,c8d7 b1h7 f6h7 a1c1,1138,ab
G7n9K,r1bqk2r/p4p2/2p4p/3pp1p1/1bB1n3/2N1Q1B1/PPP2PPP/2KR3R b kq - 1 13,e4c3 e3e5 c8e6 e5h8,1113,ga
J5qGM,5k2/r7/p5p1/Pq3n2/1P1p2pP/5Q2/2R5/5RK1 w - - 0 39,f3g4 b5f1 g1f1 f5e3 f1e2 e3g4,1199,al en ga op
Fzygq,4n3/3nk2p/Q1p5/2qNp3/4Pp2/P7/3B3P/3K4 b - - 3 29,c6d5 d2b4 c5b4 a3b4,1105,en fe
Lnn3l,r5k1/ppp1Q1pp/4p3/8/8/2q5/P1P3PP/5R1K b - - 1 19,c3c4 e7f7 g8h8 f7f8 a8f8 f1f8,1177,en gr mt op
BWLef,2qr1r2/1p3ppk/2p2b1p/p3pP1Q/P5PP/2P1B3/1P3P2/R4RK1 w - - 1 27,e3c5 g7g6 h5h6 h7h6,1134,ge
EBQBE,3K4/8/8/8/4Q3/8/8/4k1q1 b - - 7 69,e1d1 e4b1 d1e2 b1g1,1114,en sp
MJh3b,8/p7/5k2/1P1p4/5P2/5K2/8/8 b - - 2 42,d5d4 f3e4 d4d3 e4d3 f6f5 d3e3,1185,en ve
BCOQE,r4rk1/ppP2ppp/4b3/2R5/2B5/8/PP4PP/RNn2K2 w - - 1 18,c4e6 f7e6 f1e1 c1d3 e1e2 d3c5,1127,ab ga
H1P4o,8/5k2/3p1p2/1pp5/1p2RP2/6r1/1P3K2/1B6 b - - 2 38,g3b3 b1a2 c5c4 a2b3,1171,en fe
DavYj,5rk1/1p3qpp/p5n1/3p4/1b4Q1/2N5/PPPB2PP/R5K1 w - - 3 20,g4b4 f7f2 g1h1 f2f1 a1f1 f8f1,1191,ga gr mt op
01xk5,r3k2r/pp1n1pp1/4p3/3pPnPp/2pP1Q1P/2B2N2/qPPK1P2/3R3R b kq - 5 19,g7g6 d1a1 a2a1 h1a1,1164,ge
LOC0l,3Q1K2/1b3N1k/p2P2p1/1p4p1/1q6/r7/8/1B6 b - - 0 47,a3f3 b1g6 h7g6 d8g5 g6h7 g5h6,1190,al en mt
9T0yP,8/6kp/6p1/pp1B4/P2Pp3/2r1PrP1/4K2R/6R1 w - - 1 31,a4b5 c3c2 e2d1 c2h2,1102,en sp
BrpL7,8/p7/3k1p2/1r6/7P/3p2P1/5PK1/5R2 w - - 0 61,h4h5 b5h5 f1d1 h5d5,1192,en ve
Kq98q,5brk/2Q2N2/4pq1p/2pp4/1p4PP/8/1P1B3K/8 b - - 1 29,h8h7 f7g5 h7g6 c7h7,1189,ab en mt
3GJHs,2krr3/pp6/7p/q1pb1pp1/Q3p3/P1P4P/1P3PPb/RNB1RK2 w - - 4 23,a4a5 d5c4 e1e2 d8d1,1172,fe mt
MHiHJ,5r1k/ppp3pp/2n2q2/3p2N1/1P1Pp3/1QP5/P2B2PP/R4NK1 w - - 2 22,b3d5 f6f2 g1h1 f2f1 a1f1 f8f1,1166,al gr mt
H3U7s,rn3rk1/pp2np2/2p1p1p1/3pP1Pp/N2P4/1P1P1NP1/1P3P2/R3K2R b KQ - 0 14,b7b6 a4b6 a7b6 a1a8,1180,ab ge
7dDH4,5R2/5ppk/p6p/1b1RP3/1p6/1Pr5/6PP/6K1 w - - 4 31,f8f7 c3c1 g1f2 c1f1 f2e3 f1f7,1157,en sp
CXtpM,8/8/2p5/2Q5/4p2P/2kq4/8/4K3 b - - 5 64,d3c4 c5c4 c3c4 h4h5,1144,en ve
9jD8Q,8/2R2Bk1/p7/1p6/6P1/8/3r1bK1/r4R2 b - - 8 48,f2g3 g2g3 a1f1 f7c4,1147,ab en op
4GmqD,r2k3r/2p2p1p/pp1p1q2/1Pn1pN1Q/4P3/2PPB1P1/2PK1P2/1R6 b - - 5 23,a6b5 e3g5 f6g5 h5g5,1115,fe
BE2Sm,4r3/1pp2rk1/p2p2p1/3P1q1p/2P5/1PN1Q1R1/P5PP/4R1K1 w - - 0 26,e3e8 f5f2 g1h1 f2f1 e1f1 f7f1,1162,en gr mt op
JUlD4,r2qk2r/p2bbp2/1P2p1p1/n2pPn1p/Q2P1P2/2P2NP1/1p1N1B1P/1R2KB1R w Kkq - 1 17,a4a5 a7b6 a5a8 d8a8,1128,ge
9oO93,8/1pk3Q1/2p3p1/2bp4/8/2N5/PPPK4/q7 b - - 0 33,c7b6 c3a4 b6a5 a4c5,1128,al en
4oaqH,r1bq1rk1/p2p1p2/1p1P2pp/n2pP2P/4Q1P1/3B1N2/PPP5/R4K1R w - - 0 21,e4d5 c8b7 d5d4 b7f3,1190,sp
Fkzr8,5r2/4p2p/p3k1pb/1p2P3/3PN3/4P3/P3K1PP/2R5 w - - 2 23,c1c6 e6d5 c6a6 d5e4,1180,en ga ve
HpHHF,r2qk2r/pppbnp2/3p1bpp/1B1P4/4Pp2/2N4P/PPPQ2P1/2KR2NR w kq - 0 12,d2f4 f6g5 f4g5 h6g5,1167,fe
1Fw7S,3rr1k1/p4ppp/1p6/5bn1/Nq1P3Q/bP2B3/P3RPPP/4R1K1 w - - 0 26,e3g5 b4e1 e2e1 e8e1,1112,gr mt
FuzMw,r1q1k1r1/pppbbn2/3p1pNn/3Pp1pQ/4P3/2PB4/PP3PPP/RNB2RK1 w q - 1 14,b1d2 d7g4 h5h6 f7h6 g6e7 e8e7,1171,ge
KHhiO,8/kp1r4/pbpN2p1/4Pq2/5P2/P1Q5/1P6/K1R5 b - - 5 37,f5f4 d6c8 a7b8 c8b6,1182,al en
I0f5R,r1k2r2/ppp4q/3p4/4p1Rp/2Q1Pb2/3P1R2/PPP1KP2/8 b - - 2 24,h7f7 c4f7 f8f7 g5g8 c8d7 g8a8,1170,sp
1zOs3,8/8/3P1k2/2K4p/4p2P/8/8/8 b - - 0 59,f6e6 c5c6 e4e3 d6d7 e6e7 c6c7,1172,en ve
4UBs6,4r3/6pk/3n1qp1/3Q3P/3P2P1/4BP1R/6K1/8 b - - 0 43,e8e3 h5g6 h7g6 d5h5,1131,ab al en mt
MXUAI,2kr3r/pp1nRpp1/6q1/1Bp4p/3p4/8/PPP2PP1/R2Q2K1 b - - 3 17,h8e8 b5d7 d8d7 e7e8,1149,ga
AvIA7,r1bqrbk1/1p1n1ppp/p3p3/2ppP3/1P3P2/P2BPR2/1BPN2PP/R2Q2K1 b - - 1 13,c5c4 d3h7 g8h7 f3h3 h7g8 d1h5,1123,al op
07eR9,3r2k1/5pp1/pp2p2p/1qr5/4N1R1/1P2PQ2/P3nPPP/R6K b - - 7 26,c5d5 e4f6 g8f8 f6d5,1198,fe
CKLBQ,4r1k1/5p2/p6p/1p2q1B1/2pp3Q/8/PPP2PPR/R4K2 w - - 1 23,h4h6 e5e2 f1g1 e2e1 a1e1 e8e1,1174,en gr mt op
9FnGA,1r3rk1/ppb3pp/2p2nb1/2Pp4/3Pp1Pq/2Q1B1NP/PP1N1PK1/R4R2 b - - 9 21,g6e8 g3f5 h4h3 g2h3,1195,ge
4zfek,b5k1/5p1p/P5p1/8/6P1/P6P/B6r/R4K2 w - - 1 35,a1c1 h2h1 f1e2 h1c1,1122,en sp
ES2hS,8/1p4K1/4PRP1/3k4/8/8/1q6/8 b - - 0 57,b7b5 e6e7 b2e5 g7f7,1192,en ve
99Ixs,3r1rk1/pp3p1p/2p3pq/8/5N2/5BPb/PPQ1PP1n/R2R2K1 w - - 0 20,g1h2 h3f5 h2g1 f5c2,1169,ab
8xHCA,3r4/5Bkp/1q1N2p1/p7/1p1N1Q2/1P3P2/7P/6K1 b - - 0 33,b6d6 d4e6 d6e6 f7e6,1187,en ga
LhCHB,3rq1k1/ppQ2ppp/2p1b3/8/2PN4/1P6/6rP/1K1RR3 b - - 3 22,e8f8 d4e6 d8d1 e1d1 f7e6 d1d8 f8d8 c7d8,1157,fe
5EJo5,Q6k/4r1pp/2p2qb1/8/8/8/PP4PP/4R2K b - - 1 31,g6e8 a8e8 e7e8 e1e8 f6f8 e8f8,1128,en gr mt
EC9Df,6k1/1pp1rpp1/1p1p1n1p/q2P4/2B5/P1PQ3P/1P3PP1/R5K1 b - - 0 23,a5c5 b2b4 c5c4 d3c4,1167,en ge
2R6PS,3r3k/1p5p/p4R2/1bp1p3/4P3/2R5/PPP3PP/6K1 w - - 1 29,c3c5 d8d1 g1f2 d1f1 f2e3 f1f6,1110,en sp
CrZfL,q5k1/1R1Q1p1p/2p2bp1/2rp4/8/5P2/4N1PP/5K2 b - - 3 30,a8a1 f1f2 f6h4 g2g3,1115,en ve
JFeuN,2r4k/n5pP/p3p3/2q1B3/P2r1P2/2P4R/2Q3PK/8 w - - 0 34,e5d4 c5d4 c3d4 c8c2,1135,ab en
5AHAO,3r4/1R4Pk/4b2p/4N3/1P3P1b/2P2K2/6P1/8 w - - 2 36,g2g4 e6d5 f3e2 d5b7,1156,en ga
3OacI,Nn5r/1p3ppp/1p1k4/2p5/6n1/1P2PQP1/P2P1P1P/q1B2RK1 w - - 2 19,c1a3 a1f1 g1f1 g4h2 f1e2 h2f3,1151,al ga op
H343S,r1b1kbnr/pp2p1p1/6q1/2pQ2Pp/2P5/NP5P/P2P1P2/R1B1K1NR w KQkq - 3 15,d5c5 g6e4 c5e3 e4h1,1165,fe ga
C1HVv,3r1r1k/6pp/p2p1q2/1p1Q4/8/2P3R1/PP4PP/3R2K1 w - - 5 31,g3d3 f6f2 g1h1 f2f1 d1f1 f8f1,1137,en gr mt op
5a60K,r2r1k2/1p1bNpp1/4pn1p/p7/P6B/1qP5/1P2QPPP/R3R1K1 w - - 1 20,h4f6 g7f6 e7f5 e6f5,1170,ge
AIerI,1rb5/4k2Q/4p3/p2p4/3P4/8/1p3K2/8 b - - 9 43,e7d6 h7h2 d6c6 h2b8 c8b7 b8e8,1120,en sp
2bVfy,3r3k/p7/7p/8/8/1Pn1N3/P2p1PPP/3R2K1 w - - 3 34,g1f1 c3d1 e3d1 d8e8,1171,en ve
4eYJJ,5rk1/pp3pp1/4p2p/4P3/1P1n3N/P1rqP2Q/6PP/4RRK1 w - - 0 28,e3d4 d3d4 g1h1 c3h3,1149,ab
EH6F5,4k3/1q1p1p1p/2pQp3/5r2/P2R4/4P1P1/2P2K1P/8 w - - 3 31,f2g2 c6c5 e3e4 c5d4,1142,ab en fe
L18JW,3Q4/5pkp/p7/4pP2/2P1q3/8/5PPP/1r1R2K1 w - - 7 31,c4c5 e4e1 d1e1 b1e1,1198,en gr mt op
0NN19,rnbqk1nr/pp3ppp/3bp3/3pN3/2pP1B2/2N1P3/PPP2PPP/R2QKB1R b KQkq - 3 6,f7f6 d1h5 g7g6 e5g6 h7g6 h5h8,1198,fe ge
F27QG,5rk1/5pp1/7p/2p5/1pPRPP2/7P/1PK2P2/r5NR w - - 0 29,d4d1 b4b3 c2b3 a1d1,1157,al en
78i8J,2r2k2/7R/P6p/6p1/3r1p2/2p4P/5KP1/2R5 b - - 1 45,c3c2 h7h8 f8e7 h8c8,1131,en sp
3Pp8G,3Q4/1b6/2r5/1k4P1/p1pp4/8/PP6/2K5 w - - 4 49,d8f6 c6f6 g5f6 b7d5,1166,en ve
6oWOT,4r1k1/2r2ppp/8/p4Q2/Pn1q1P2/1B1p3P/6P1/2RR3K b - - 7 31,c7c1 f5f7 g8h8 f7e8,1189,ga gr mt
MNpH6,2q5/2Pk1p1p/pK4p1/1p6/8/1P6/P6P/3R4 b - - 5 44,d7e6 d1d8 c8c7 b6c7,1155,en ge
C83T2,7r/2k2p2/B3p1p1/p1q4p/P7/2P4P/5PP1/1R1R2K1 b - - 3 27,h8d8 b1b7 c7c6 d1d8,1115,al en
E2d7V,5r2/pp2k1pp/2b1p3/4K3/4p3/P1N3PP/1PP3P1/3R4 w - - 0 26,c3e4 f8f5 e5d4 f5d5 d4e3 d5d1,1171,en sp
F6qE6,4rrk1/pp3pp1/7p/3P4/1Ppq4/5QP1/P6P/4RR1K b - - 1 25,c4c3 e1e8 f8e8 f3f7 g8h7 f7e8 d4d5 h1g1,1178,al en ga ve
7Rrgt,3r2k1/pp3p2/1q1b3p/5b2/1P5p/P2P4/3QNPP1/2R2RK1 w - - 0 28,d2h6 d6h2 g1h2 b6h6,1189,ab
CHdxl,6rk/pp4p1/4R2p/8/5Q2/q1P5/3r2PP/6RK b - - 5 32,a3c3 e6h6 g7h6 f4h6,1136,en mt op
ANjSa,6k1/pb3r2/2p4Q/3pP3/5PP1/N1P5/PP3qPK/3R4 w - - 0 34,f4f5 f7h7 h6h7 g8h7,1189,en fe
EuTwT,rn3r1k/pp4pp/2P1pq2/4p1N1/8/P1NP4/1PP3PP/R1BQ2K1 w - - 0 15,c6b7 f6f2 g1h1 f2f1 d1f1 f8f1,1152,gr mt
JXcsx,8/5ppp/2pkp3/1p1p4/2rP4/P2K1P1P/1P4P1/4R3 b - - 5 30,f7f6 b2b3 c4d4 d3d4,1102,en ge
8H2qH,8/3k3Q/3p4/5p2/8/7P/q5P1/7K b - - 1 44,d7e6 h7g8 e6f6 g8a2,1113,en sp
4KrzP,3b4/8/8/P7/6Kp/7P/6kP/8 b - - 0 54,g2h2 a5a6 d8b6 g4h4 h2g2 h4g4,1146,en ve
DhoMk,r1k4r/4Bppp/3p4/1pbq4/Q7/5N2/PP3PPP/3R1RK1 w - - 0 19,a4b5 c5f2 f1f2 d5b5,1199,ab
6MDEA,r4rk1/pp4pp/3qQp2/2pP4/2n2N2/6R1/PP4P1/4R2K b - - 1 29,g8h8 f4g6 h7g6 g3h3,1130,mt op
Bbgkt,3r1rk1/1b4pp/p3pB2/2p5/1pP3N1/1P1n2RP/P4PP1/4R1K1 b - - 0 29,d3e1 g4h6 g8h8 f6g7,1124,fe mt
3KFmp,4rrk1/2Q2ppp/8/pq6/8/5R2/P5PP/5R1K w - - 0 26,f3f7 b5f1 f7f1 f8f1,1109,en gr mt
6BZ9Q,r1bqr1k1/p1p2pp1/1p3n1p/2pnP3/2N5/2PPQ1P1/PP3PBP/RN3RK1 w - - 1 15,e3f3 c8g4 e5f6 g4f3,1159,ge
2WZay,r4k2/1pp2pp1/2np3p/p2Bp3/P7/NQPP1q1P/1P3b1K/R1BR1n2 w - - 3 18,d1f1 f3g3 h2h1 g3h3,1165,al mt
HU1bt,r5r1/2qk4/2p1pn2/2P5/1p1P2P1/pP2QP1R/P7/2K4R b - - 0 33,a8f8 h3h7 f6h7 h1h7 d7d8 h7c7,1183,op sp
KKtg3,6k1/p7/8/8/1pp2K1P/8/PP6/8 b - - 1 60,c4c3 b2c3 b4c3 f4e3,1130,en ve
IAPtn,r3kb1r/1p3ppp/p1n1b3/4p3/6P1/1N2B3/PPP2PBP/3RK1R1 b kq - 0 13,e6g4 g2c6 b7c6 g1g4,1176,ab
85Al2,r2qk1nr/pp3ppp/2np4/1Bb4b/4p3/4PN1P/PBPP1PP1/RN1Q1RK1 w kq - 0 9,b2g7 h5f3 g2f3 d8g5 g1h2 g5g7,1185,ga
Kfeuv,7k/R4Qpp/3p4/P3b3/1P6/6PP/3r4/2r3K1 w - - 5 43,f7f1 e5d4 g1h1 c1f1,1121,en fe ga mt
2oIkP,r5k1/2P1Qppp/4p3/4P3/8/7P/p4PPK/r7 b - - 0 36,a1c1 e7d8 a8d8 c7d8q,1135,en gr mt
BCKqn,rnb2rk1/ppp2ppp/4pn2/3q4/3P4/2PBP3/P4PPP/R1BQK1NR w KQ - 0 8,d1c2 d5g2 f2f3 g2h1,1104,fe ge
F75eq,5rk1/ppp2Rpp/5p2/5N2/2P2P2/3P2P1/2n1QK1P/2q5 b - - 0 28,f8f7 e2e8 f7f8 f5e7 g8h8 e8f8,1119,al en mt
DeGw8,r6r/p1p1k1p1/4p3/3pP3/8/1QP1P1q1/PP1N2P1/2K2R2 b - - 4 25,g3g2 b3b4 e7d8 f1f8 h8f8 b4f8 d8d7 f8a8 g2g1 c1c2,1185,en sp
1ocqA,4r3/pp1k2rp/2n1pp2/1Q1p4/1P1P1q2/5N2/P4PPP/2R1R1K1 b - - 4 21,g7g2 g1g2 e8g8 g2f1,1127,ve
L2KH9,3r1rk1/1p1bnppp/1p1p1q2/2pPn3/1P1BP3/P4N2/2P1BPPP/R2Q1RK1 w - c6 0 18,d4b2 e5f3 e2f3 f6b2,1110,ab
3rRA1,5r2/ppp1k3/4p3/1Np5/3bQ1pp/7P/PPP2qP1/3R3K w - - 2 26,b5d4 f2f1 d1f1 f8f1 h1h2 g4g3,1183,en mt op
3R93H,6k1/1r4p1/b6p/3pPQ2/3P1N2/1q3P2/6PP/3R2K1 w - - 2 43,d1c1 b3e3 g1h1 e3c1,1180,en ga gr mt
1llOL,rnbq1rk1/pp2ppbp/4n1p1/2P5/2P5/3B1N1P/PP3PP1/RNBQ1RK1 w - - 1 10,c1e3 g7b2 d1c2 b2a1,1160,ge
8BUAx,5r1k/1p4p1/p5p1/8/2QPprPq/P1P3R1/5PK1/2R5 w - - 1 30,c1h1 f4f2 g2g1 f2f1 c4f1 f8f1 g1f1 h4h1,1126,al en
BcszB,R2b1r2/3k3p/2pp3p/8/1rP3B1/4P1P1/6K1/4R3 b - - 3 32,d7e7 a8a7 e7f6 e1f1 f6e5 f1f8,1168,en sp
IZ3Sf,1r1b2k1/5ppp/5P2/1p1pP3/1PpQb1P1/2P4P/q2BB3/5RK1 w - - 1 26,f6g7 d8b6 d4b6 b8b6,1253,fe
0F5Gg,8/pk3p1p/1p3n2/5R2/5B2/2R3P1/PPP2PKP/3qr3 w - - 9 34,f5f6 e1g1 g2h3 d1h5,1208,en mt
1XGw2,rn1qk1nr/pbp2ppp/1p1bp3/4N3/2PPpB2/2N5/PP3PPP/R2QKB1R b KQkq - 3 7,f7f6 d1h5 g7g6 e5g6 h7g6 h5h8,1278,fe ge
0z13c,2k1r1r1/pp2b2p/2p3b1/B2p1p2/P2NnP2/1P2P1P1/2PQ3P/4RRK1 w - - 0 29,d2b4 e7b4 a5b4 c6c5 b4c5 e4c5,1293,ga
9GbWq,2r2r1k/pp5P/8/3Pp3/4P3/4Pq2/PQ2KP2/5R1R w - - 1 25,e2d2 f3f2 f1f2 f8f2 d2d3 f2b2,1204,en op sp
Jn6NE,r1b2rk1/5ppp/5b2/1p2p3/p2pN3/P2P1Q2/BPq3PP/R4RK1 b - - 1 19,c8b7 e4f6 g7f6 f3b7,1281,ab
47YZ2,r2qr1k1/pppbbppp/5n2/4pNQ1/3nP3/3P2P1/PPP3BP/RNB2RK1 b - - 3 12,e7f8 f5h6 g8h8 h6f7,1249,al fe
5fMMd,8/R4k2/6r1/8/6p1/P5K1/8/8 b - - 2 61,f7f6 a7a6 f6f7 a6g6 f7g6 a3a4,1292,en ve
Aoojl,4r1k1/p1p1rppp/1pQ5/8/P7/1q2BP2/5KPP/4R3 b - - 1 25,e7e3 c6e8 e3e8 e1e8,1261,en gr mt
Lrb8F,r2qk2r/2p2ppp/n3p3/p2pP3/1p1Pn3/1P6/PBP2PPP/R2QK1NR w KQkq - 0 12,f2f3 d8h4 g2g3 e4g3 h2g3 h4h1,1286,fe ge
BLAT1,Nn1k1b1r/pp2pppp/2pq1n2/5b2/8/P4P2/2PP2PP/R1BQKBNR w KQ - 1 10,g2g3 d6e5 g1e2 e5a1,1271,ga
LFq4m,r5rk/p1p2p1p/2p2Pp1/2b1qb2/5R1Q/6PP/PpP4K/8 b - - 0 24,b2b1q h4h7 h8h7 f4h4,1241,al mt op
D9LuI,8/4k3/R3p2r/3p4/3K1Pp1/1P4P1/P7/8 w - - 1 46,f4f5 e6e5 d4d5 h6a6,1270,ab en
ADzif,5k1r/1R4pp/1p3p2/2p5/4r3/P7/6PP/2KR4 b - - 1 29,h7h5 d1d8 e4e8 d8e8 f8e8 b7b8 e8d7 b8h8,1287,al en sp
5mOp7,8/8/5ppk/7p/5R1P/3r1P2/5K2/8 b - - 0 45,g6g5 f4f6 h6g7 h4g5 d3d5 f3f4,1205,al en ve
3qT1y,1R5k/p4rpp/6n1/2p1p3/4P1b1/P5P1/2Pq3P/5R1K b - - 1 29,g6f8 b8f8 f7f8 f1f8,1207,en gr mt
FsDso,rn1qk1nr/pp3ppp/3bp3/3pN3/5B2/3P3P/PPP1QPP1/RN2K2R b KQkq - 2 9,f7f6 e2h5 g7g6 e5g6 h7g6 h5h8,1270,fe ge
41chS,r5rk/b1pq1ppp/p1pp4/8/PP2Pp1Q/2PP3P/7P/RN3R1K w - - 0 18,f1f4 g7g5 h4h5 g5f4,1267,ga
EQo0y,4r1r1/1bq3k1/p2p1np1/1pP3N1/4PQ2/2p2P2/4B3/2K3RR b - - 1 27,c7c5 h1h7 f6h7 f4f7 g7h8 f7h7,1224,ga mt op
KpIfJ,3q1bk1/p1r2p1p/3p2p1/4p3/4P3/1P2BP2/P2Q1KPP/2R5 w - - 6 25,d2a5 c7c2 c1c2 d8a5,1277,ab en
FxJcc,8/7p/5kp1/1p3p2/1Pp3P1/5P1P/2B4r/2R2K2 w - - 1 42,g4f5 h2h1 f1e2 h1c1,1275,en sp
INML5,8/8/5pk1/7p/5R1P/1r4K1/5P2/8 w - - 9 38,f4f3 b3f3 g3f3 g6f5,1254,en ve
2ssTe,4r1k1/ppp2pp1/7n/3Q4/3n4/5N2/P2q1PPP/6K1 w - - 0 26,f3d2 e8e1 d2f1 d4e2 g1h1 e1f1,1251,al en gr mt
JSEDz,1R4k1/2pqbpp1/4pn1p/2Pp4/p2P4/P1N1PN2/3B1PPP/6K1 b - - 0 22,g8h7 f3e5 d7e8 b8e8,1299,ge
93XZp,1k6/1p6/3Rp3/1p1bP3/8/P3Kp2/8/8 b - - 8 43,b8a7 d6d5 e6d5 e5e6,1265,en op
9r4ZV,7k/2b3p1/7p/5r2/5P2/3P2KP/1B3P2/3R4 w - - 3 34,g3g4 f5f4 g4g3 f4b4 g3f3 b4b2,1242,ab en
10e8X,7r/2Bn2k1/2p3bp/1pN3p1/1P6/8/P4PPP/4R1K1 b - - 0 27,d7c5 c7e5 g7f7 e5h8,1245,en sp
6Quxj,8/p7/1p5p/2ppk1p1/1P4P1/P1PPK1P1/8/8 w - - 0 35,b4b5 d5d4 e3d2 d4c3 d2c3 e5d5,1236,en ve
7eKPd,5r1k/2p3pp/pb6/1p1Q4/4P3/2P1qN2/PP4PP/R6K w - - 7 28,a1e1 e3e1 f3e1 f8f1,1289,en gr mt op
CBdwY,r1b1k1nr/ppp1q1pp/2np1p2/7Q/1bB1P2N/8/PB3PPP/RN3RK1 b kq - 1 10,g7g6 h4g6 h7g6 h5h8,1208,fe ge
8Ep9A,6k1/p1p3rp/1p1p2PQ/3Pp2n/BPP1P2q/7P/P3N3/5RK1 w - - 3 27,a4d7 g7g6 h6g6 h7g6,1271,ga
2gVIg,r2q1r1k/1p4pp/p1p2b2/5Q2/4N3/3P4/PP4PP/3R1RK1 w - - 7 23,b2b3 f6d4 g1h1 f8f5,1264,ab
7yfuV,1Q6/8/8/5K2/5p1P/2k4q/8/8 w - - 7 95,f5f4 h3h2 f4f5 h2b8,1273,en sp
21MSp,2rk1b2/1p6/4Qp2/pq1p1P1P/3Pp3/1N6/PP4P1/5R1K w - - 5 28,e6f6 f8e7 f6h8 d8d7,1230,en ve
JHdQO,r2r2k1/ppp2pp1/3q3p/8/2Q1R3/8/PPP2PPP/2K1R3 w - - 1 20,e4e7 d6d2 c1b1 d2d1 e1d1 d8d1,1286,en gr mt op
9qgWz,rn1k1bnr/pp3ppp/2p1b3/4p3/2P1PP2/2N5/PP4PP/R1B1KBNR b KQ - 0 7,b8d7 f4f5 e6f5 e4f5,1244,ge
Iiivk,r2q1k1r/pp4p1/3b1n2/3B4/8/6P1/PP5P/R1BQ1RK1 w - - 3 19,d5b7 d8b6 g1g2 b6b7,1200,ga
5rJqm,2rb2k1/5p2/br1p1n2/1p1Pp1pp/4P3/2n3BP/R1QNBPP1/2N3K1 w - - 3 29,a2a6 c3e2 c1e2 c8c2,1200,ab
FoqwJ,5r2/pq4kp/2b1Qpp1/1p1pp3/1P6/2PN3R/P1P2PPP/6K1 b - - 3 26,c6d7 e6e7 f8f7 h3h7 g7h7 e7f7,1277,al en
IR9AP,8/p5pk/7p/4Qp1q/PP3P2/7P/7K/8 b - - 0 43,h7g6 e5e8 g6f6 e8h5,1220,al en sp
03Qyl,8/5pk1/p2r2p1/1p6/1P2p1Pp/P1R1P2P/5PK1/8 b - - 0 38,d6d3 c3d3 e4d3 g2f1,1241,en ve
GOWzk,3r2k1/3P1ppp/p7/Qp6/1P1Rn3/4PNPq/P1r2n1P/5RK1 b - - 2 30,d8d7 a5d8 d7d8 d4d8,1296,gr mt op
0bC8r,4k2r/r2b1ppp/1pp1p3/6B1/1bB5/3Q1K2/Pp3PPP/3R4 w k - 1 21,d3b3 a7a3 d1d3 a3b3,1280,fe
IOeJX,r3k1nr/pp1q1ppp/3p1b2/2p1P3/3Q1B2/8/PPP2PPP/RN3RK1 w kq - 0 12,d4d6 d7d6 e5d6 f6b2 b1d2 b2a1,1260,ge
2PK7j,5k2/7R/5N1p/6p1/5p2/r7/6K1/8 w - - 0 61,f6g4 a3g3 g2f1 g3g4,1286,en ga
1GLD6,2r1kb1r/5ppp/4p3/p7/3P1B2/1q6/1Pn1QPPP/2R2KNR w k - 2 22,e2a6 c2e3 f2e3 c8c1,1286,ab
7jAZv,r4rk1/pp4pp/2p1pq2/3p3b/2PP3P/4PN2/PPQ3P1/2K2R1R w - - 5 18,f3g5 f6f1 h1f1 f8f1 c1d2 f1f2 d2c3 f2c2,1290,sp
MbBtn,6k1/R6p/3Kp1pB/8/2r5/7P/4rPP1/8 b - - 3 34,c4d4 d6e7 e2d2 a7a8 d4d8 a8d8 d2d8 e7d8,1291,en ve
27ub0,3r1rk1/pQ1R1p1p/5pp1/q7/5Pn1/1B6/PPP2P1P/2K4R w - - 3 20,d7f7 a5d2 c1b1 d2d1 h1d1 d8d1,1289,gr mt op
9nsM8,r2qr1k1/1p2bppp/p4n2/3p2B1/3P4/2N3Q1/PnP1RPPP/4R1K1 b - - 1 17,b2c4 g5f6 e7f6 e2e8 d8e8 e1e8,1251,fe ga
1PzDb,rnbqk2r/pppp1ppp/5n2/3Np1B1/2B1P3/5Q2/P1P2PPP/b3K1NR b Kkq - 1 7,h7h6 d5f6 g7f6 g5f6 d8f6 f3f6,1215,ga ge
2UhSU,8/8/p4N1p/5pp1/3R4/6P1/r1k5/3R1K1r w - - 6 44,f1g2 h1d1 d4d1 c2d1,1247,ab en
G4qOv,8/8/4k1p1/5pPp/5PnP/5B2/6K1/8 w - - 14 56,f3g4 f5g4 g2f2 e6f5 f2e3 g4g3 e3f3 g3g2 f3g2 f5f4,1268,al en
CoPNG,3b2k1/5ppp/3p4/4p1P1/2P1P2P/p1K2PB1/Pr6/3R4 w - - 3 35,d1d6 d8a5 c3d3 b2d2 d3e3 d2d6,1242,en sp
8qPMQ,8/8/1p1P4/3P4/5k2/5pp1/8/5K2 b - - 0 58,g3g2 f1f2 f4e4 d6d7,1252,en ve
L550M,3Q1rk1/5ppp/pp6/1bb2N2/2q5/4PP2/P5P1/3R2K1 b - - 0 28,f8d8 d1d8 b5e8 d8e8 c5f8 f5e7 g8h8 e8f8,1223,al en gr mt
Ev8jE,8/6p1/5p1k/6r1/3KQ1P1/8/8/8 w - - 9 70,d4e3 g5e5 e4e5 f6e5,1279,en fe
Dq7xv,8/8/2p5/1pB2p1p/3PbP1P/1k2P3/1P1K4/8 w - - 12 56,c5a3 b5b4 a3b4 b3b4,1260,en ge
CNTQU,r7/1kp3p1/4p2p/2R5/1P5Q/5bP1/4qP1P/5RK1 w - - 1 30,h4e7 e2f1 g1f1 a8a1 c5c1 a1c1,1276,al en mt op
5BfoM,6k1/pp4p1/6p1/2p2p2/4n3/PqP2Q1P/1P2R1P1/3rB1K1 b - - 3 29,b3c4 e2e4 c4e4 f3d1,1281,ab en
3G6D2,N3kb1r/1b3ppp/p3pn2/1p6/3P1B2/2q1PN1P/P4PP1/R2QK2R w KQk - 0 15,d1d2 c3a1 e1e2 a1h1,1247,sp
8uJSs,8/pb5p/2pkp3/6PP/8/PB1N1rn1/1PP5/2K3R1 w - - 0 30,g5g6 g3e2 c1d2 e2g1 g6h7 f3f8,1287,en ga ve
2uHts,3r1r1k/ppp3pp/2n5/3Q4/4BB2/P3P3/1q2NPPP/2R1K2R w K - 2 17,d5c4 b2d2 e1f1 d2d1 c1d1 d8d1,1251,gr mt op
J5YrP,k2q2r1/pp6/1b2p3/3p4/8/Q3n1B1/PP4PP/4RR1K b - - 3 28,g8g3 f1f8 g3g8 f8d8,1296,fe
HY9nO,2rr1bk1/1q3ppp/p1b1p3/Q2n4/P7/1B2BP2/1PP1N1PP/3RR1K1 w - - 3 23,e3f2 f8b4 a5d8 c8d8,1288,ga ge
BhzpE,r1br2k1/p3p2p/2p3p1/2BNb1P1/7n/7P/PPP3B1/1K1R3R b - - 0 22,h4g2 d5e7 g8g7 d1d8,1233,ab
DHc0D,8/5p2/3P1k2/R5p1/B3K3/5P2/4r3/5b2 w - - 2 45,e4d5 e2e5 d5d4 e5a5,1280,en sp
JeLgk,1r6/1Pk5/7p/4R1pP/8/5P2/2K5/8 b - - 0 59,b8b7 e5e7 c7b6 e7b7 b6b7 c2d3 b7c7 d3e4,1231,en ve
7Is92,4rr1k/pQ4pp/8/P7/3n2p1/6B1/B4KPP/4R3 w - - 0 38,f2g1 e8e1 g3e1 d4e2 g1h1 f8f1,1223,gr mt
9CIAR,2q2rk1/5pp1/6n1/7p/1PP1Q3/P1NR2P1/4KP2/8 w - - 6 33,d3d4 f8e8 e4e8 c8e8,1216,en fe
KzSjj,r1bqkbnr/pp3ppp/2n5/3pN3/4p3/8/PBPPPPPP/RN1QKB1R b KQkq - 1 6,f8d6 e5c6 b7c6 b2g7 d8g5 g7h8,1238,ab ge
3HKqR,6k1/5p2/6p1/p4r1p/P6P/4B1P1/1b2rP2/1R3RK1 b - - 0 28,g8g7 b1b2 e2b2 e3d4 f7f6 d4b2,1297,al en ga op
18f5i,r1b2rk1/pp2bppp/2q1p3/8/8/3BBP2/PPP3PP/R2Q1RK1 b - - 1 13,b7b6 d3e4 c6c7 e4a8,1218,sp
CDGtm,1r4k1/3nppbp/3p2p1/3P4/8/2P4P/PP1R1PP1/4K2R b K - 1 22,b8b2 d2b2 g7c3 b2d2,1266,en ve
M5RLZ,5rk1/pp4pp/4pr2/3pQ1N1/3P4/1P6/P1q3PP/3RR1K1 w - - 5 27,g5e6 c2f2 g1h1 f2f1 e1f1 f6f1 d1f1 f8f1,1250,gr mt op
BEAW4,8/8/1R5p/1P5n/2K2k2/5Ppr/4N3/8 b - - 7 55,f4f3 e2g1 f3g2 g1h3 g2h3 b6h6,1245,en fe ga
C4v9L,4k3/2p2n1P/5K2/4P3/8/8/8/8 b - - 0 60,c7c5 e5e6 f7h8 f6g7 e8e7 g7h8,1233,en ge
3vlGn,r1b2rk1/1p1nppbp/p2P2p1/4P3/PqBQ1BP1/2N4P/1PP5/R3K2R b KQ - 0 17,e7d6 c4f7 f8f7 d4b4,1292,ab
80YXp,8/6p1/1k1Rp3/pP2P3/6p1/2r1r3/3K3P/1R6 b - - 1 37,b6c7 b5b6 c7b7 d6d7 b7c8 b6b7 c8d7 b7b8q,1282,al en
Dm9Ei,2b1r3/r1P2pkp/p3p1p1/1p6/3N4/8/P5PP/2R1R1K1 b - - 2 27,e8e7 d4c6 a7c7 c6e7 c7e7 c1c8,1278,ab en ga sp
G2qBd,2kr2r1/1pp2B2/p2p1R2/4p2p/4P3/3P3q/PPP1KB2/3R4 b - - 0 25,g8g2 f7e6 h3e6 f6e6 d8f8 d1f1,1298,ga ve
01GBu,5r1k/3p2bp/p4pp1/qp1br3/4P3/1Q4B1/PP2RPPP/4R1K1 w - - 0 23,e4d5 a5e1 e2e1 e5e1,1209,gr mt
DiNmd,2kr4/pp3pqp/2p3b1/1B2n3/4pNP1/P3P2P/2PPQ3/R3K2R w KQ - 0 19,b5a4 e5f3 e1f2 d8d2 e2d2 f3d2,1291,al fe
HEUgg,rnbqk1nr/pp3ppp/3b4/2ppN3/4pP2/4P1P1/PPPP2BP/RNBQK2R b KQkq f3 0 6,f7f6 d1h5 g7g6 e5g6 h7g6 h5h8,1246,fe ge
Khiyt,6rk/1pq2p1p/pn1p1PpQ/2pP4/P1P1r3/1P1N1R2/7P/7K b - - 3 27,b6d7 h6h7 h8h7 f3h3 e4h4 h3h4,1290,al mt op
388yZ,7R/p4p2/3kp3/4q3/1p6/3Q4/PP3r2/K7 b - - 3 37,e5d5 h8d8 d6e7 d8d5,1298,en sp
KpeCS,8/8/4p3/4rk2/1KP5/8/5R2/8 b - - 0 46,f5e4 f2e2 e4f5 e2e5 f5e5 c4c5 e5d5 b4b5,1246,en ve
M61us,1r4k1/1p3n2/pR4pp/P1Pp1p2/Q2Pq3/4P3/5PPP/1R4K1 w - - 0 28,b6b7 e4b1 b7b1 b8b1 a4d1 b1d1,1287,en gr mt
ArsWn,5rr1/1p2pq1k/2p4P/p2pBNn1/P2Pn3/1P1Q4/2P5/2K2RR1 b - - 3 36,f7g6 f5e7 g6e6 e7g8,1207,ga ge
G0N5A,1k1r4/pb5r/1p1p4/4pp2/8/4P1PP/PP2BP1K/2R2R2 w - - 0 23,a2a4 h7h3 h2h3 d8h8 e2h5 h8h5,1286,al en mt op
AT8TC,3r4/1p6/2k5/2p2b1p/6pP/1PK3P1/P2N1P2/4R3 w - - 3 41,e1e5 d8d3 c3c2 d3d5 e5f5 d5f5,1297,ab en
CZVPS,8/2pk1r2/R7/8/1R4K1/p3r3/8/8 b - - 7 46,c7c5 b4b7 d7c8 b7f7,1271,en sp
7Prp5,1qn5/3R1p1p/2p2kp1/2Np4/3P4/4QP1P/1r4P1/4K3 b - - 5 40,b8b4 e1f1 b2b1 f1f2,1244,en ve
5ssug,4r1k1/1Qp2ppp/p7/1p6/8/2N5/Pnq2PPP/2BR2K1 w - - 0 21,c1b2 c2d1 c3d1 e8e1,1285,en gr mt op
3EUuN,2k2bnr/ppp2pp1/7p/7q/2BQPB2/2P3Pb/PP5P/R3R1K1 w - - 3 16,a1d1 f8c5 c4e2 c5d4,1246,fe
COgHd,8/1p3pk1/p2p2p1/P2Rp3/1qB1P1P1/1P3P2/2KP1r2/R7 b - - 0 33,f2f3 a1a4 b4a4 b3a4,1228,en ge
Jup0g,8/pp1R2pk/8/4p2p/1P2B3/2q3PP/P6K/8 b - - 1 34,h7h6 d7d6 g7g6 d6g6 h6h7 g6c6 h7h8 c6c3,1260,ab en
E5cpv,2bq1rk1/1r4p1/p3pbQp/1p1p4/3P1P2/P1PB1R2/1P4PP/R5K1 b - - 2 22,d8e8 g6h7 g8f7 d3g6 f7e7 g6e8,1202,sp
BIFJW,r1b1r1k1/ppqn1ppp/2nbp3/3pN3/3P1B2/2PB1N2/PP2QPPP/R3K2R w KQ - 5 12,d3h7 g8h7 f3g5 h7g8,1229,ve
K07VU,r4rk1/pp2n1pp/4R3/2qp4/2N3Q1/8/PP3PPP/4R1K1 w - - 2 21,e6e7 c5f2 g1h1 f2f1 e1f1 f8f1,1263,gr mt op
D8JZI,4r2k/p2R2pp/2Q2pn1/6q1/8/1P3BP1/P4P1P/6K1 w - - 3 27,d7d5 e8e1 g1g2 g6f4,1250,en fe mt
BsxLc,r2q1rk1/ppp1bpp1/3pb2p/4n2n/4P3/P1P5/1PBP1PPP/RNBQR1K1 w - - 0 11,d1h5 e6g4 h5g4 e5g4,1261,ge
Jrt0v,r4rk1/pppq2pp/2n2n2/4pN2/3pP3/P2P1Q2/NPP3PP/R4RK1 b - - 3 17,f6e8 f5h6 g7h6 f3f8,1253,ab mt
KfflU,4r1k1/1b3pbp/pP4p1/q2p4/P1rp1BB1/1Q6/5PPP/1R3RK1 b - - 1 24,a5a4 b3a4 c4a4 g4d7 e8e4 d7a4,1265,al ga
4Kiuc,3r1k1r/p4ppp/4b3/2P5/Q3Bp2/2P2P1q/PP2K2P/R1B4R w - - 1 20,c1f4 h3g2 e2e1 g2h1 e1f2 h1a1,1272,sp
9xykn,8/8/p5kp/2pp1p2/5P1K/PPP5/7P/8 b - - 0 36,d5d4 c3d4 c5d4 h4g3,1266,en ve
Db9Li,r2r2k1/p2R1ppp/1p4q1/3Q4/3P4/4PK2/P4PPP/R7 b - - 2 21,d8d7 d5a8 d7d8 a8d8,1287,en gr mt
6ObWS,4r2k/p4b2/1p3r2/8/3Q1N2/1P3P2/P3P3/4qNKB b - - 1 43,e1h4 f4g6 f7g6 d4h4,1290,ab fe
DAG7N,r2R2k1/p4ppp/2b1pqn1/1pP1p3/4P3/4BPQ1/PP2N1PP/2R3K1 b - - 0 23,a8d8 e3g5 f6g5 g3g5,1212,ge
IK21D,2r4r/5kp1/N7/1p4p1/1P6/P7/4nPPP/R4R1K w - - 3 23,f1e1 h8h2 h1h2 c8h8,1235,al en mt op
Ij07O,4r3/2N2k2/2p5/6p1/3P4/r1P1p3/8/2K1R3 w - - 0 38,c7e8 a3a1 c1c2 a1e1,1298,en sp
KuZOF,5b2/8/6P1/1kP4P/p7/8/K4p2/5N2 w - - 3 57,h5h6 f8h6 c5c6 b5c6 a2a3 c6b5,1206,en ve
8BvZ6,r4r1k/ppp4p/6RQ/3B4/8/8/Pq1N2PP/R6K w - - 0 24,a1b1 b2b1 d2b1 f8f1,1295,gr mt op
5qKgE,2kr1b1r/pp3ppp/4p3/1B1pqb2/8/4BQ2/PP3PPP/R4RK1 b - - 1 16,c8b8 e3f4 f8d6 f4e5,1247,fe
2jJqX,r3k2r/1p2bp1p/3ppp2/pP2n3/1q2P3/1NN5/1PP1QPPP/R3K2R b KQkq - 0 15,e5c4 a1a4 c4b2 a4b4,1292,ge
LmZVC,4k1nr/r2qppbp/p5p1/2Q3B1/3p4/6P1/PP3P1P/RN2R1K1 b k - 2 17,e7e5 e1e5 g7e5 c5e5 e8f8 e5h8,1271,ga
Bg1Z1,4rk2/pbR3p1/1p1pBp2/3P2p1/1P4P1/5P2/P6P/4K3 b - - 6 31,b7d5 c7f7 f8g8 f7e7 d5e6 e7e8,1243,ab en
70tLw,rnb1kr2/pp1p1pQp/4p2B/2b1Nq2/8/8/P1R1K1PP/5B1n b q - 5 16,c5e7 c2c8 e7d8 g7f8,1250,al mt
MvdIN,3r4/8/p7/8/3k4/3P3R/3r4/2R3K1 b - - 6 49,d2d3 h3d3 d4d3 c1d1 d3c3 d1d8,1292,al en sp
A5GKC,1r6/1Pk2ppp/8/4K3/1R6/7P/5PP1/8 b - - 6 42,b8b7 b4b7 c7b7 e5d6,1287,en ve
HBtvY,r1bq1rk1/pp3ppp/2p5/2Qp4/5B2/2P5/P1P2PPP/3RR1K1 b - - 1 15,d8b6 c5f8 g8f8 f4d6 f8g8 e1e8,1215,al gr mt op
4A8Ad,Q7/5pk1/1p1K4/2n1P3/5P2/7r/8/8 w - - 2 56,a8d5 h3d3 d5d3 c5d3,1209,en fe
JJy4L,1k1r4/1pp1rB2/p3P2p/P2P2p1/1P1R4/7P/6P1/6K1 b - - 0 38,c7c6 d5d6 e7e6 f7e6,1246,en ge
LSP9Q,r1bq1rk1/3pn1bp/2pQppp1/p7/4P2B/2N5/PPP1BPPP/R4RK1 w - - 0 12,e4e5 e7f5 e5f6 f5d6,1247,ga
18Y4T,r4rk1/pp3pbp/3p1qp1/2pB4/3nP3/3Q1P1P/PPPB1P2/R3K2R w KQ - 5 15,e1c1 d4e2 c1b1 f6b2,1252,ab mt
Mom9f,5k1r/p1p2pp1/1p3n2/8/Q1Pp4/3P1NPq/PP2PK2/R4R2 w - - 3 20,f1h1 f6g4 f2e1 h3h1 e1d2 h1a1,1263,sp
7Cn1E,1R6/p2k1p1p/B1p1pnrB/3p2p1/3P4/5P2/P2K1P1P/8 w - - 1 22,a6c8 d7c7 b8a8 g6h6,1208,en ve
Ckb87,3rr1k1/pb3pnp/2p1q1pQ/1p6/4N3/2P5/PPB2PPP/R2R2K1 w - - 4 25,e4g5 d8d1 a1d1 e6e1 d1e1 e8e1,1217,gr mt op
7dCut,qr4k1/5pp1/3Qp2p/3n4/8/5PP1/1PRB2KP/8 w - - 0 31,d6c6 a8c6 c2c6 b8b2,1273,en fe
2nBfB,3q1rk1/p1p1b1pp/Qrn2p2/3bp3/4P3/P2P2P1/1P2NPBP/R1B2RK1 w - - 3 16,a6a4 d5b3 a4c6 b6c6,1287,ge
B6mi1,4Q3/6pk/4b2p/1p6/p2Rp3/1qP4P/5PP1/6K1 w - - 8 33,d4e4 b3b1 g1h2 b1e4,1236,en ga
Kgx80,r1b1r1k1/p3qpp1/1b5p/2p5/4n3/BBP2N2/P2PQ1PP/RN3RK1 w - - 4 21,g1h1 e4g3 h2g3 e7e2,1234,ab
Jdow5,8/k4N2/P4p2/1P6/2B1p3/2P2bP1/3K4/6r1 w - - 1 48,f7d6 g1d1 d2e3 d1d6,1239,en sp
LTzkb,2Q5/3R1pk1/4p1pp/8/4q3/4P1PP/5P1K/1r6 w - - 4 51,c8c3 e6e5 d7f7 g7f7,1212,en ve
Jspch,5r1r/3k2b1/2n2q1p/1pp1p3/4P1p1/P1QPP3/3N2PP/R1R1N1K1 w - - 2 28,c3c5 f6f2 g1h1 f2f1 d2f1 f8f1,1278,ga gr mt op
BLb0r,r1b1R3/p4pk1/1p4p1/3p3p/P2P2qn/1P1B4/1B1Q1PPP/R5K1 w - - 1 25,f2f3 h4f3 g1h1 f3d2,1238,fe
8g4U8,2r1kb1r/pQpqn1pp/B1np4/8/5P2/2N5/PPP3PP/R1B2RK1 w k - 1 17,f1e1 c8b8 b7b8 c6b8,1214,ge
6f4JY,4Rrk1/6p1/p7/3p2N1/1q1P1PK1/8/8/4R3 b - - 1 46,b4d4 e8f8 g8f8 g5e6 f8e8 e6d4,1233,ab al en ga
6wCrC,6Q1/8/5p2/4bkp1/8/1P4PP/P4PK1/3q4 b - - 2 41,d1c2 g8h7 f5e6 h7c2,1272,en sp
94ISz,r3r1k1/pppq2p1/2nb1n1p/8/3P4/2P1BN1b/PP2BPP1/RN1Q1RK1 w - - 0 14,g2h3 d7h3 e2c4 g8h8,1208,ve
21tKf,4rr2/pp4kp/2p2pN1/q5pQ/8/1B6/P3RPPP/6K1 w - - 3 28,g6f8 a5e1 e2e1 e8e1,1243,en gr mt op
0IXSS,5k2/pp2r2p/5p2/3p4/3PPnqp/2P5/PP3QPP/1R2R1K1 w - - 2 31,h2h3 f4h3 g1f1 h3f2,1208,en fe
535Bz,r1bq1rk1/ppp2pp1/3p3p/2PNn3/4P3/8/PPP2PPP/R2QKB1R w KQ - 2 11,d1h5 c8g4 h5g4 e5g4,1289,ge
8yggL,rnbqr1k1/pp4pp/3bP3/4N3/2B1p3/1QP3p1/PP3PPP/R3K2R b KQ - 0 14,d8f6 e6e7 g8h8 e5f7 f6f7 c4f7,1216,ab
9gSrB,2kr3r/ppp2p2/2np1n2/4p1pp/P1B1P3/2PPPN1q/1P1N1K2/R2Q2R1 w - - 2 16,g1g3 f6g4 f2e2 h3g3,1220,al
5VPvQ,4r3/2Q5/2p2pp1/1p4k1/4PPP1/3q4/7K/7R b - - 0 37,g5g4 h1g1 g4f3 g1g3 f3e2 g3d3,1256,en sp
6whMh,8/p2r4/4k3/6p1/2pK2P1/2R5/P7/8 w - - 4 41,d4c4 d7c7 c4b3 c7c3 b3c3 e6e5,1251,en ve
0OujE,4r1k1/2p2ppp/3pq3/3b4/Q7/4bP1P/1P3BP1/4R2K b - - 5 32,e3f2 a4e8 e6e8 e1e8,1244,en gr mt
AUsEl,4rrk1/5ppp/2p2n2/p2p1NQ1/1q6/4P3/6PP/5RK1 b - - 5 28,b4g4 f5h6 g8h8 h6g4,1278,fe
EoaSP,rnb2rk1/1p1p1ppp/pq2pn2/2b5/N1PNPP2/8/PP2B1PP/R1BQK2R b KQ - 2 10,b6b4 c1d2 b4a4 d1a4,1244,ge ve
LimA0,2r1r3/1p3kpR/p3bb2/8/4PP2/P4QP1/1P6/1K6 w - - 5 36,e4e5 e6f5 b1a2 f5h7,1204,en ga
7nEnz,4n1k1/b4pp1/2p4p/5q2/2NP4/2P2N2/5PPP/4R1K1 b - - 1 33,g8f8 e1e8 f8e8 c4d6 e8d7 d6f5,1242,al en ga op
4jxyt,4rb1r/pp2nppp/2k5/2pN4/1PP5/4B3/P4PPP/2KR3R b - - 0 18,e7f5 b4b5 c6d7 d5f6 d7c8 f6e8,1283,ab
3n7ag,3k4/8/8/3P4/8/1P1B2p1/6Kr/2R1b3 w - - 4 64,g2g1 e1f2 g1f1 h2h1 f1g2 h1c1,1275,en sp
7ejZQ,3r2k1/b1p2pp1/2p4p/2P5/QP6/PN2P3/1q3PPP/R5K1 w - - 3 31,a4a7 b2a1 b3a1 d8d1,1226,en gr mt op
9Z14h,2br4/1p4k1/p1p2pn1/4p2p/1P2P3/3BKN2/1PP2P2/6R1 b - - 1 27,g7f7 d3c4 f7g7 f3h4,1268,en fe
DRGpf,r1b2r2/2q1bppk/2p2n1p/p1p1NP2/3p4/3P2Q1/PPP1N1PP/R1B2RK1 w - - 1 15,e5f7 c7g3 e2g3 f8f7,1256,ge
C2H4I,rnbq1rk1/p3bpp1/1p2pn1p/2p1p3/2B1N1PP/2N2Q2/PPPP1P2/R1B1K2R b KQ - 0 10,c8b7 e4f6 e7f6 f3b7,1206,ab
AjqUm,1k1r3r/1p4bp/p4pp1/2R1p3/6P1/4BK1P/PP3P2/2R5 b - - 3 24,d8c8 c5c8 h8c8 e3a7 b8a7 c1c8,1231,al en
5AGuq,6k1/p2b4/6p1/2p3Bp/3b4/5KP1/P7/3R4 w - - 0 41,g5e3 d7g4 f3e4 g4d1,1209,en sp
5sYcJ,r1b2q1k/1p6/p7/8/2B5/2Q2n2/PPP4P/2K4R b - - 1 27,f8g7 c3f3 g7g5 c1b1,1284,ve
A4UKc,rnbq1r2/ppp1p2Q/6p1/4k3/2B2n2/8/PPPP2PP/RNB2RK1 w - - 0 12,d2d3 f4e2 g1h1 f8f1,1239,ab al gr mt
JzQat,2b1k3/2P2p2/6pp/1p6/8/5P2/Pb4PP/1R5K b - - 1 25,b2e5 b1e1 f7f6 f3f4 e8d7 f4e5,1290,en fe
3Y3JZ,r2q2k1/1b3rpp/p1pBpp2/2Pp4/2p3Q1/2P1P3/PP3PPP/R4RK1 w - - 2 17,g4e6 b7c8 e6f7 g8f7,1293,ge
4jU4X,r3k2r/pb2bpp1/1ppqpnB1/4N3/2pP1P2/P1N5/1PQ2PPP/R3K2R b KQkq - 1 14,f7g6 c2g6 e8d8 e5f7 d8d7 f7d6,1276,ga
0T9iz,r5rk/2qn1p1p/p1bppPpQ/6P1/p1PpPR2/3P2NP/1P4B1/R5K1 b - - 3 24,a8b8 h6h7 h8h7 f4h4,1291,al mt op
IHSFV,8/1pr1b2p/3pk1p1/1R2p3/pPP1P3/P2KNrP1/7P/2R5 w - - 3 33,d3e2 f3e3 e2e3 e7g5 e3d3 g5c1,1240,al en op sp
3SLU2,8/r6p/2p1k3/2Bp4/p1n5/5R1P/5PP1/6K1 b - - 5 45,a4a3 c5a7 a3a2 a7d4,1271,en ve
Cjwit,3r1r2/ppkn3Q/2p5/3pNB2/3P4/2b5/PPP3PP/6K1 w - - 0 23,f5d7 c3d4 g1h1 f8f1,1221,en ga gr mt
C9cLm,3r1q2/pp4kp/2p3p1/8/4p1n1/1B2P3/PPQ2PP1/2R2K1R w - - 4 26,h1h4 g4e3 f1g1 e3c2,1290,fe
1PKDC,r1b1k2r/1pqpbp1p/p1n1p1pQ/2p5/2B1PPn1/P1NP1N2/1PP3PP/R1B1K2R w KQkq - 6 11,h6g7 e7f6 g7h8 f6h8,1288,ge
6DvnI,1rbr2k1/3p1p1p/p3p1p1/1p6/P1nNP3/1R6/2B2PPP/3R2K1 b - - 4 22,b5b4 d4c6 d7c6 d1d8,1233,ab
DzBzy,r1b1k2r/p1p1np2/np6/3pP1pp/3q1p2/2NN4/PP2K1PP/R1BQ1B1R w kq d6 0 19,e5d6 c8g4 e2e1 g4d1,1251,sp
3F12F,r5k1/2p2ppp/4q3/1NPp1b2/3Qp3/4P3/5PPP/4R1K1 b - - 0 22,c7c6 b5c7 e6g6 c7a8 f5h3 g2g3,1214,en ga ve
MubGf,3r2k1/1ppr1pp1/p7/4p2P/2Bqb3/3P2Q1/PPP5/2K2R1R w - - 0 25,d3e4 d4d2 c1b1 d2d1 f1d1 d7d1 h1d1 d8d1,1262,gr mt op
A2PlB,r5k1/2qp2p1/ppb1pr1p/8/P4pRR/2P4Q/2P1BPPP/6K1 b - - 1 21,d7d6 h4h6 f6h6 h3h6,1224,fe
GPXPV,r1bq1rk1/b4ppp/pppp1Nn1/4p3/1PB1P3/P2PBN1P/2P2PP1/R3QRK1 b - - 0 13,d8f6 e3g5 f6f3 g2f3,1218,ge
Jf5Nr,3r4/p1pNnkpp/1p3p2/8/8/1P6/P1P2P1P/2KR4 b - - 7 24,f7e6 d7c5 b6c5 d1d8,1249,ab en
Hvear,8/8/2P4p/1pk2Q2/6K1/8/7P/2q5 b - - 6 59,c5c6 f5c8 c6d5 c8c1,1293,en sp
5aPwP,8/4r3/6p1/1R6/3KN1kp/8/8/8 w - - 0 63,b5g5 g4f4 g5g6 e7e4,1208,en ve
2prnp,4r1k1/6pp/2b1B2r/p2p4/1q1p4/1PbP1QP1/2P2R1P/3R1N1K b - - 5 33,e8e6 f3f7 g8h8 f7f8 b4f8 f2f8,1227,gr mt
6B6yW,4k3/2pp3R/b4Q2/8/4P3/qP3P2/P2n4/1K4R1 w - - 1 33,b1a1 d2b3 a1b1 a6d3,1204,en fe mt
9IhZA,r7/pbppq1bQ/1p3kp1/8/3pP3/3P4/PPP2PPP/RN3RK1 w - - 2 15,b1d2 a8h8 h7h8 g7h8,1284,ge
HcyAa,5r1k/p2nq1b1/1p5p/2p1p2p/Pn1pP2N/1P1P2PB/2P1Q2K/2B2R2 b - - 3 29,f8f1 h4g6 h8h7 g6e7,1237,ga
JCpSd,r2q1rk1/pp3ppp/2pn1b2/8/3P4/1P1Q3P/P1P3B1/RN3RK1 b - - 2 19,d8b6 f1f6 g7f6 d3g3 g8h8 g3d6,1269,ga op
HhBjj,r1bq1rk1/pp3pbp/4pnp1/2p1B3/3pP3/3P2P1/PPP1NPBP/R2Q1RK1 b - - 1 11,b7b6 e5f6 d8f6 e4e5 f6e5 g2a8,1288,ab
5FyPY,2R1k2r/1p3pp1/p3pn1p/4N3/4Pn2/8/PP1r1PPP/5RK1 b k - 1 18,d2d8 c8d8 e8d8 e5f7 d8c7 f7h8,1215,al ga
1mOaX,1k1r4/1p3p2/p1pp1R2/4p3/4P2r/PBPP2p1/1P4P1/R5K1 w - - 0 26,f6f7 d8h8 g1f1 h4h1 f1e2 h1a1,1276,en sp
LoLP5,8/7b/7P/2B3p1/8/3p1k2/3Kp3/1B6 w - - 6 65,c5e7 f3f2 e7c5 f2f1 b1d3 h7d3 d2d3 e2e1q,1298,en ve
J0MSi,1k5r/ppp1QPbp/1q1r2p1/8/6B1/1P3P2/P4P1P/5RK1 b - - 0 21,d6f6 e7e8 h8e8 f7e8q,1259,gr mt
9lZ1b,r2kr1R1/p1pbp3/1pn2b2/P2Q3p/3PnB2/2P1PN2/1P3q1P/2K4R b - - 1 24,f2f3 g8e8 d8e8 d5g8,1296,al fe mt
JVEQB,2rq1rk1/pp3pbp/2n1p1p1/2Pp1n2/1P1P4/4BB1P/P2QNPP1/1R3RK1 b - - 0 18,d8f6 e3g5 c6d4 g5f6 d4f3 g2f3,1268,ge
AlWXU,8/8/2N5/8/4kp1p/4p3/4K1P1/8 w - - 0 55,c6a5 f4f3 g2f3 e4f4 a5c4 h4h3 c4e3 h3h2 e2f2 h2h1q,1284,en op
M86DS,3r2k1/pp2pp1p/2n5/2B3P1/3bN1P1/7P/PPP5/2K4R w - - 2 22,h1d1 d4b2 c1b2 d8d1,1298,ab al en
IGTTp,1n6/8/p1p2Qp1/4p3/5kbR/8/PP2p3/1K1B2q1 b - - 1 39,f4g3 h4g4 g3g4 f6g6 g4f4 g6g1 e2d1r g1d1,1291,al en sp
EqXZ7,3k3r/5R2/p4pQq/1pp1pP2/3p4/P2P4/1PP5/1K6 b - - 1 38,h6h1 b1a2 h1d5 b2b3,1259,en ve
EWtr5,4Rbk1/p4ppp/1p6/5n2/1Pr3P1/8/P4P1P/3R2K1 b - - 0 31,f5e7 e8f8 g8f8 d1d8,1214,al en gr mt op
J10DB,r1bq2k1/1p6/p4p2/3p1n1B/3P4/r6P/P2Q2P1/4RRK1 b - - 1 25,d8f8 e1e8 f8e8 h5e8,1244,fe
Kgm4I,r1bqk2r/ppp1bpp1/3p3p/8/3QP1nP/2N1B3/PPP2PP1/R3KB1R w KQkq - 2 10,d4g7 e7f6 g7h8 f6h8,1265,ge
LJ19j,r1b5/ppp2pk1/1b3q1p/1N6/2p5/1P6/P4PPP/R1B1Q1K1 b - - 0 17,f6a1 c1h6 g7h6 e1a1,1223,ab
LPe3N,1r3k2/p6p/3p1b2/3B1p2/3P2p1/8/2P4P/2K1R1R1 w - - 0 31,e1e6 f6g5 c1d1 b8b1 d1e2 b1g1,1264,en sp
8i6j0,r2qkbnr/ppp3pp/2n2p2/8/4P3/2pB1Q1P/PP1P1PP1/RNB1K2R w KQkq - 0 9,d2c3 c6e5 d3b5 c7c6 f3h5 g7g6,1299,ve
BtZkp,8/4Q1b1/6pk/P4p1p/1P2P3/8/3r1qPP/5RK1 w - - 0 36,f1f2 d2d1 f2f1 g7d4 g1h1 d1f1,1200,al en gr mt
BEgiz,r2qkb1r/1pp3pp/p1npbp2/3N1NBQ/4P2P/6P1/PPP2P2/R4RK1 b kq - 1 15,g7g6 d5f6 d8f6 g5f6 g6h5 f6h8,1275,fe
13JdQ,r1bq2k1/ppp3p1/3b2Qp/4n3/4P3/2N1B3/PPP2PPP/R3K2R w KQ - 2 14,g6h5 c8g4 h5e5 d6e5,1290,ge
GQkVl,r1b1k2r/ppppq1pp/3b1R2/1B2N1B1/3n4/8/PPP3PP/RN1Q2K1 b kq - 0 10,g7f6 d1h5 e8d8 e5f7 e7f7 h5f7,1230,ga
Cu7jP,2r1r2k/pppp1ppp/8/8/2q5/P7/1P1QNPPP/R3K2R w KQ - 2 16,b2b4 e8e2 d2e2 c4c3 e1f1 c3a1,1270,ga op
CWlA8,2qb1Q2/6pk/5p1p/2pN1P2/1pP1p3/1P5P/1B4PK/8 w - - 0 45,b2c1 d8c7 d5c7 c8f8,1271,ab en
5PAjQ,5rk1/1b3ppp/pq1p4/3Pp3/1Pr5/3Q1B1P/5PP1/1R3RK1 b - - 1 22,c4b4 b1b4 b6b4 f1b1 b4c5 b1b7,1258,sp
HA3yt,7k/6p1/2p4p/p1p1q3/P1P5/7P/2PQ2P1/6K1 b - - 1 34,e5d4 d2d4 c5d4 g1f2,1277,en ve
GTlPy,r1b2nk1/pp4pp/2n1p3/1q1pP3/3P1Q2/1N6/PP2N1PP/5RK1 b - - 2 17,c8d7 f4f7 g8h8 f7f8 a8f8 f1f8,1228,al gr mt
2NPgU,2q3k1/5pp1/4p2n/p2pP2Q/Pr3R2/6R1/6PK/8 b - - 0 40,b4f4 h5h6 f4h4 h6h4,1288,en fe
7b4X6,1k3b1r/pp4p1/2pq1nP1/Q2p3p/N6p/1P1PP2B/P1P1N3/2K4R w - - 0 22,e2f4 d6a3 c1b1 f8b4 a5b4 a3b4,1215,ge
87ZwT,2k1r3/pbpp1p2/1p3P2/2q2n2/8/PB3P2/1Q4PP/R4RK1 w - - 5 28,g1h1 f5g3 h2g3 e8h8,1299,mt op
6G0xZ,2k4r/pppr1ppp/8/3n4/8/bP2BN2/P3KPPP/3R1B1R w - - 0 20,g2g3 d5c3 e2e1 d7d1,1229,ab ga mt
Lof4O,5Q2/8/q4k2/1n6/5PpP/4P1P1/8/5K2 b - - 5 65,f6e6 f8h6 e6e7 h6a6,1244,en sp
2PNVy,r3kb1r/p2q2p1/2p1b2p/n2npp2/B3N3/2N2Q2/PPPP1PPP/R1B2RK1 w kq - 0 13,f3h5 e6f7 h5f3 f5e4,1230,ve
CtMhM,r1b1r1k1/ppB2ppp/2p5/8/3RN3/1Bb2Q2/Pq3PPP/5K1R b - - 0 18,c3d4 f3f7 g8h8 f7e8,1293,ga gr mt
FOG5Z,1R1rr3/5p1p/5p2/2p5/k1N1BP2/1pP5/6PP/6K1 b - - 0 32,d8b8 e4c6 b8b5 c6e8,1257,en fe ga
GrSLW,r2qk2r/pp2bpp1/2p4p/3p1b2/3Qn3/P1P3P1/1P1BPPBP/RN3RK1 w kq - 1 12,d4g7 e7f6 g7h8 f6h8,1260,ge
4ZycL,3r1k2/1p3r1p/p5p1/3p4/1PpN1PP1/P1PnR2P/6K1/5R2 b - - 1 28,d3f4 f1f4 f7f4 d4e6 f8e7 e6f4,1280,ab al en ga op
HXrix,r1b1kN2/4n3/p1n1Pq1P/1pPp1p2/8/P2B4/2P1Q3/R2K3R w q - 0 29,h6h7 f6a1 d1d2 a1h1,1202,sp
AZcaD,8/4kp2/1p3p2/p1p4P/P1PpKPP1/1P6/8/8 w - - 1 43,h5h6 e7f8 e4d3 f8g8,1200,en ve
HaC2n,3r1r1k/p5R1/1p2p2P/8/4N3/4Pn2/PPP5/1K4R1 w - - 1 29,g1f1 f3d2 e4d2 f8f1 d2f1 d8d1,1257,ab en ga gr mt op
KZhp3,2k1r3/pp3Q2/2p1r1B1/3p4/8/P3P3/1PP3Pq/2KR4 b - - 0 24,h2g2 g6f5 c8b8 f5e6,1292,en fe
81n7I,2rq1r2/Qp2p1kp/3pbpp1/2n5/2P1P3/1PN2P2/P3B1PP/R4RK1 w - - 1 16,b3b4 c8a8 a7a8 d8a8,1216,ge
COkAm,8/6k1/2N3p1/1K4Pp/2R4P/8/8/r3b3 w - - 2 54,c6e5 a1a5 b5c6 a5e5,1210,en sp
E9vik,5rk1/1RQ2Pp1/4p3/3pP3/1p6/3q1PK1/6P1/8 b - - 0 37,g8h8 b7b8 d3g6 g3f2 g6f7 c7f7,1299,en fe ve
0HTsP,B2k4/p1pn1q1p/3p1n2/8/6b1/3P4/PPP2KPP/RNB1R3 w - - 1 17,b1c3 f6e4 f2g1 f7f2 g1h1 f2e1,1227,ab ga gr mt
3ertK,1b1r2k1/5q1p/5p1Q/pNRpr3/P7/4P3/5PPP/5RK1 w - - 4 27,b5d4 e5h5 h6h5 f7h5,1247,ge
47nhj,r3r3/pp4p1/2np3p/5R1k/4q2P/P5Q1/6P1/5R1K b - - 7 31,g7g5 f5g5 h6g5 g3g5,1219,mt op
8d76c,2K5/7Q/8/8/8/7P/8/q1k5 w - - 0 61,h3h4 a1a8 c8c7 a8a7 c7c6 a7h7,1264,en sp
8F0yF,8/4k3/1p6/1P1K1P2/p2P4/8/8/8 w - - 0 54,d5c6 a4a3 d4d5 a3a2 d5d6 e7d8,1213,en ve
ECBzx,1r4k1/3Q2pp/1r2p3/6q1/p1p1p3/1P2P1P1/1KP3PP/R4R2 b - - 0 25,c4b3 d7f7 g8h8 f7f8 b8f8 f1f8,1260,en gr mt op
1d3KZ,1Q3bk1/5ppp/8/2P5/3q4/4p3/2Q2PPP/r1B3K1 w - - 0 30,f2e3 d4e3 g1f1 a1c1 c2c1 e3c1,1263,en fe ga
35rO0,r4rk1/pppn1pb1/7p/3P1q2/3PN3/2PB2Pb/PP3Q1P/R3R1K1 b - - 8 17,f5f2 e4f2 d7f6 f2h3,1226,ge
HA30f,r2qk2r/pp4pp/2n1b3/3n1p2/3Pp3/2N5/PP2BPPP/R1BQ1RK1 w kq - 0 13,e2c4 d5c3 b2c3 e6c4,1269,ab
CJ20X,r7/pp1r1k2/2p2p2/2P4N/3n4/P7/1P3PR1/4RK2 b - - 3 34,a8g8 g2g8 f7g8 h5f6 g8f7 f6d7,1258,al en ga
0KCeN,1r4k1/pB3r2/1p2QBp1/2p1P2P/3P4/2P1q3/PP4KP/8 b - - 1 30,b8b7 e6e8 f7f8 e8g6 b7g7 g6g7,1262,en mt sp
EEoY3,2k2r2/p1p5/8/3PpN1p/3PP1n1/2P3P1/qrRKQ3/5R2 w - - 3 42,f5e7 c8d7 c2b2 a2b2,1232,ve
LGyoz,6k1/1R1n1ppp/2N1p3/3p4/1P6/3P3P/1r4PK/8 b - - 4 37,d7f6 b7b8 f6e8 b8e8,1238,en gr mt
EGmuQ,r4rk1/pp3ppp/5n2/8/3R4/5BPb/4PP1P/1N1R2K1 b - - 4 17,f8b8 f3b7 b8b7 d4d8 f6e8 d8a8,1260,fe op
M48OH,r1bq1rk1/pn3pp1/2p2b1p/4p3/1P6/3B4/P1PP1PPP/RNBQ1RK1 w - - 1 13,c1b2 e5e4 b2f6 d8f6 d3e4 f6a1,1294,ge
CASlY,5rk1/8/rp2R1p1/pNp1p3/2P1PbP1/5P1q/PP2Q3/3R2K1 w - - 0 31,e2g2 f4e3 g1f1 f8f3,1205,ab
9iJ0Z,r1b2rk1/ppqpnp1p/4p1pB/4b3/N7/3B1Q2/PP4PP/R4R1K b - - 3 15,e5g7 h6g7 g8g7 f3f6 g7g8 f6e7,1258,al ga
7bAwU,7r/p2k4/1pnp4/3NpP2/6Pr/P3BP2/2B5/3R2K1 w - - 1 28,g1f2 h4h2 f2f1 h2c2,1255,sp
6o8GP,6k1/3R4/3p1p2/2pP1K1P/2PbPP2/7r/8/8 b - - 4 53,h3h5 f5g6 h5h6 g6h6,1296,en ve
1v0E3,2Q5/4krp1/p1np4/1p6/1P2Pq2/2PP4/P5PP/1R4K1 w - - 12 33,c8c6 f4f2 g1h1 f2f1 b1f1 f7f1,1232,en gr mt op
4uB6s,3r3r/ppp3pk/2nbq2p/8/5B1Q/2P4N/PP3P1P/R4RK1 b - - 8 20,h8e8 h3g5 h7g8 g5e6,1202,fe
JT31m,4bk1r/1p3p2/p3p3/3p2R1/6Pp/8/P4P1N/1B4K1 w - - 3 39,f2f4 f7f6 g5g6 e8g6,1252,en ge
Lu3lN,r4rk1/1pp2ppp/3p4/p3p2q/2B1P3/3PBP1b/PPP2P1K/R2Q3R w - - 4 16,f3f4 h3g4 h2g2 g4d1 h1h5 d1h5,1266,ab
4AAmC,q5k1/5pp1/4pb1p/8/1pPp4/1P1P1QP1/3BRPKP/r7 w - - 0 30,d2b4 a1g1 g2g1 a8f3,1215,al en
1nDy5,r4rk1/1q4p1/3p4/4p1NQ/3n4/7P/2P2P2/5RK1 b - - 2 25,f8f6 h5h7 g8f8 h7h8 f8e7 h8g7 e7d8 g7b7,1288,al sp
E1Cmv,rn3rk1/4nppp/1p6/q3P3/8/2PB3N/PP3PbP/R1BQK2R w KQ - 0 13,d3h7 g8h7 h3g5 h7g8,1221,ve
Iz7NO,3r2k1/p4ppp/8/Q1p1p3/2PrPn2/P4PqP/3R2P1/3R1BK1 b - - 5 31,d4d2 a5d8 d2d8 d1d8,1258,gr mt
KJHAD,b3r1k1/6p1/6qp/1p2pp2/1N3n2/2N1QP2/PPP3PP/3R2K1 w - - 2 30,e3f2 f4h3 g1f1 h3f2,1237,fe
HU7oW,r2qk2r/p1b2pp1/2p1bn2/4p2p/2NpP3/BP1B4/P1P2PPP/R2Q1RK1 w kq - 0 14,d1f3 e6g4 f3g3 h5h4 g3e5 c7e5,1233,ge
8ng2B,4r1k1/p1Q3pp/1pN4q/7r/2P1p1n1/7P/PP3PP1/4RR1K w - - 1 26,c7d7 h5h3 g2h3 h6h3 h1g1 h3h2,1219,mt op
6nlgc,8/6p1/1p5p/1P6/1kP2RP1/7r/1K6/8 b - - 3 41,h3c3 c4c5 b4b5 b2c3,1212,ab al en
4c74M,6k1/5p2/p7/4q3/1P1bB3/2pK3P/2Q2P2/8 w - - 10 42,c2e2 e5b5 d3d4 b5e2,1200,al en sp
7ZHJ3,2b5/8/1k5p/pP1KP1pP/P3p1P1/4P3/8/8 b - - 0 40,c8b7 d5d6 b7c8 e5e6 c8e6 d6e6,1264,en ve
Dh2iE,4nr2/3P4/1p1k4/p3R3/7q/8/P4PPP/4R1K1 w - - 0 33,d7e8q h4f2 g1h1 f2f1 e1f1 f8f1,1265,en gr mt op
0Ltag,2k3rr/ppq1b3/2n5/2p4p/2P2pbP/PP1PQ3/1B1N2BK/R4R2 w - - 0 23,e3f4 e7d6 d2e4 d6f4,1256,fe
2XQCm,r3k2r/2p1bpp1/p1np2bp/Pp2p2P/1P2P1P1/q1PPBN2/2KNQP2/3R3R b kq - 2 19,g6h7 d1a1 a3a1 h1a1,1249,ge
ISKaM,r1b2rk1/p1p1bppp/4q3/N1pQn3/8/2N5/PPP2PPP/R1B2RK1 w - - 0 14,f1e1 e5f3 g2f3 e6e1,1220,ab
3B7eR,8/6p1/7p/4k3/5p1P/2Q1pqP1/5P1K/8 b - - 11 53,e5e4 c3c6 e4e5 c6f3,1223,al en sp
25013,8/8/5r1p/4k2K/6R1/6P1/8/8 b - - 0 58,e5f5 g4f4 f5e6 f4f6 e6f6 h5h6 f6f5 h6h5,1292,en ve
KYASx,1Rr3k1/3q1ppp/4p3/3pP3/Q4b2/5P2/5P1P/6K1 b - - 5 36,d7c7 a4e8 c8e8 b8e8,1284,en gr mt op
Fzkn4,2q3k1/4Q1pp/P1b2p2/8/5P2/7P/6P1/R6K w - - 1 36,a1d1 c8h3 h1g1 h3g2,1280,en fe mt
26An5,r1b1k2r/pp1p1ppp/2n1pn2/2b5/2P5/1Q6/PP1N1PPP/RNqB1RK1 b kq - 7 11,f6g4 d1g4 c6d4 f1c1,1216,ab ge
CjW6W,8/R7/P1p1k1p1/2N5/1K5p/2P5/3n4/r7 b - - 1 49,e6d6 a7d7 d6e5 d7d2,1291,en sp
4k56S,4r3/5pk1/R5p1/6Pp/7P/5PK1/8/8 b - - 22 62,e8e6 a6e6 f7e6 g3f4,1234,en ve
JT82x,2k2rr1/ppp5/8/3Q4/8/2qB4/P1P3PP/2KR4 b - - 0 22,f8d8 d3f5 c8b8 d5d8 g8d8 d1d8,1237,al en gr mt
LkVrG,3n4/p1k1bp2/bp2pp2/8/8/4B1P1/P1r1NPP1/3R1K1R w - - 5 25,d1d2 c2c1 d2d1 c1d1,1274,fe mt
BZ70b,r3k2r/p1p2ppp/2pp3n/8/4P3/2P1PQP1/PP1N3q/R3KR2 b Qkq - 1 14,e8g8 f1h1 h2h1 f3h1,1275,ge
Jk78a,r3k2r/1pp1qp2/p2p3p/3PnQ2/3p4/1P1P3P/1PP2PP1/R3R1K1 b kq - 3 16,e7d7 e1e5 d6e5 f5e5 d7e7 e5h8,1281,ga
D9o3s,5rk1/5ppp/p7/2Q1R3/q7/8/1r3PPP/2R3K1 b - - 1 25,a4f4 c5f8 g8f8 c1c8,1271,al en mt op
BmDHF,5r2/1bpp1knQ/p1q1n3/1p2P3/5p1R/2N2P2/PPP3PP/3R2K1 w - - 1 30,c3d5 c6c5 g1h1 b7d5,1290,ab
FouJ3,8/8/1N1k1r1p/4p1p1/p3K1P1/3B4/PPP4P/8 w - - 1 36,b6a4 f6f4 e4e3 f4a4 d3e4 a4a2,1273,en sp
0sGEs,k7/1R4R1/8/p7/2P5/7P/r5rK/8 w - - 0 38,g7g2 a2g2 h2g2 a8b7 h3h4 a5a4,1292,en ve
C33UG,1k1r4/pp1n2pp/3Rr3/1N6/P2Pq3/2P5/1P4PP/R2Q2K1 w - - 1 24,d1b3 e4e3 g1h1 e3e1 a1e1 e6e1,1257,gr mt op
MA5lp,1b1q2k1/p4pp1/7p/2Q5/4B3/P5P1/5P1P/6K1 b - - 0 33,d8d6 c5c8 d6f8 e4h7 g8h7 c8f8,1200,al en fe
2BDkQ,r1b1kb1r/pp3p2/n3pn1p/Pq2N1p1/2pP4/2P1P1B1/2Q2PPP/R3KB1R b KQkq - 1 14,h6h5 f1c4 b5c4 e5c4,1271,ge
GIKcR,8/pp1b2kp/1n1p1q2/2pPp1p1/2P1P1P1/3B1QNP/PP3K2/8 b - - 5 29,f6f4 g3h5 g7g8 h5f4,1213,en ga
2Nwov,r3r1k1/p1p2ppp/2Qb1q2/8/4n3/2P2N2/PP3PPP/R1B1R1K1 w - - 7 16,e1e4 d6h2 f3h2 f6c6,1285,ab
375PM,1k1R3r/pp5p/6p1/8/P1q2b2/4p2B/1PP2PP1/3R2K1 b - - 1 26,h8d8 d1d8 b8c7 d8c8 c7d6 c8c4,1257,en sp
AiUgU,8/1p6/4k1K1/p2p4/3P1r2/1P6/P2R4/8 w - - 0 36,d2e2 f4e4 e2d2 e4g4,1236,en ve
1dWrq,2r5/4Rkpp/bp1Q4/8/8/2qp4/5PPP/6K1 b - - 1 29,f7g8 d6e6 g8h8 e7e8 c8e8 e6e8,1216,en gr mt
MXyQ5,3r2k1/pp4pp/2p3p1/8/3Pr1Pb/2P4P/PP1B4/2KR1R2 w - - 0 25,d2f4 e4f4 f1f4 h4g5 c1c2 g5f4,1258,al en fe op
LU2aO,r2qkbnr/3b1ppp/p1p1p3/3pN3/3P4/2N2Q2/PPP2PPP/R1B1K2R b KQkq - 1 9,f7f6 f3h5 g7g6 e5g6 h7g6 h5h8,1280,ge
CG6sd,8/5pkp/1p2b1p1/1Pp5/5NP1/3B2rP/2K5/8 b - - 1 30,g6g5 f4h5 g7f8 h5g3,1278,en ga
GJnM2,r1b2rk1/5p2/pp1pPbpp/2p5/2P1P3/1P3B2/P3NPPP/1R3RK1 b - - 0 18,f7e6 e4e5 f6e5 f3a8,1250,ab
11WwC,1r2r1k1/5pp1/p1n4p/2N5/1PQP4/P6P/5PPq/R3RK2 w - - 1 26,e1e8 b8e8 f2f4 h2h1 f1f2 h1a1,1239,sp
55xoP,2r2rk1/ppbR2pp/4p3/4q3/1P4N1/P7/2R1QPPP/6K1 b - - 4 24,e5a1 d7d1 a1d1 e2d1,1238,ve
JL8Nk,4r1k1/pb4pp/1p6/8/4q3/1PPn1Q2/P3N1PP/R4RK1 b - - 0 30,e4e2 f3f7 g8h8 f7f8 e8f8 f1f8,1296,ga gr mt op
DpLmv,r2qkb1r/pp2nppp/8/1N1p1P2/4p3/3Q4/PPP2PPP/R1B1K2R w KQkq - 0 12,d3h3 d8a5 b5c3 d5d4,1244,fe ga
4RyrV,3rk2r/pppqbppp/4pn2/4B3/2PP4/P1NQ4/1P3PPP/R4RK1 b k - 0 13,f6g4 e5g7 h8g8 d3h7 g8g7 h7g7,1204,ge
7Ioux,2R5/1P1n2kp/pb4p1/3P1p2/8/4pB2/P5PP/6K1 w - - 4 30,b7b8q e3e2 b8b6 e2e1q,1280,ab en mt
0seVK,1R6/8/8/p1k4r/P1P2p2/1K2bP2/8/8 b - - 7 54,e3d2 b8b5 c5d6 b5h5,1226,en sp
2dKmt,8/1p6/p7/P7/1K2R3/1PP1q3/4k3/8 b - - 0 62,e2f2 e4e3 f2e3 b4c5,1297,en ve
BXOwm,6k1/6p1/5n2/4q3/1p5Q/1P3P2/2P3PP/7K w - - 1 39,h4b4 e5a1 b4e1 a1e1,1212,en gr mt
GJvEk,6k1/1r5p/2R3p1/p2p4/P7/2P5/1q3rPP/R3Q1K1 w - - 0 26,e1f2 b2a1 f2f1 b7b1 f1b1 a1b1,1212,en fe
CvA47,r1bqk2r/1pppbpp1/p6p/8/3QP3/1P6/P1P2PPP/RNB2RK1 w kq - 1 10,d4g7 e7f6 g7g3 f6a1,1276,ga ge
4Sbht,r3k2r/1b3pp1/pq1pp2p/1p5n/1P2P1n1/2P2N2/P1BNQ1PP/R1B1RK2 w kq - 5 16,d2b3 g4h2 f3h2 h5g3,1278,mt op
HVVIB,8/R5pp/2N2pk1/8/5KP1/7r/2n5/8 b - - 1 40,h3c3 c6e7 g6f7 e7d5,1205,ab en
Du0d8,r1b2k2/5ppp/1q2pn2/3p4/1p1P4/1Pp1P2P/P4PP1/RN1Q1RK1 w - - 0 17,d1d3 c8a6 d3c2 a6f1,1206,sp
1jhP2,3k4/2r2p1p/P3p1p1/1B6/1KP5/R5P1/5P1P/3r4 b - - 2 39,d8c8 a6a7 d1b1 b4c3 c7a7 a3a7,1269,en ve
0YRjN,6k1/pp4pp/q1p2pb1/2Pp4/7P/6B1/PP3PP1/4Q1K1 b - - 0 30,a6a2 e1e6 g8h8 e6c8 g6e8 c8e8,1211,en gr mt
0FK9r,3r4/1p2bk2/p5pp/3bRp2/P7/2P5/1PB3PP/5NK1 b - - 0 29,e7f6 e5d5 d8d5 c2b3 f7e7 b3d5,1208,al en fe op
D4lde,rn4nr/pp1k1ppp/4p3/1N1pP3/8/4PN2/P1P3PP/1R2K2R b K - 2 13,a7a6 b5d6 b7b5 d6f7 g8h6 f7h8,1257,ge
Gc8sv,2r3k1/5ppp/p2Qbq2/4p3/3nP3/4B3/PP3PPP/1K1R1B1R w - - 1 19,e3d4 e6a2 b1a2 f6d6,1276,ab
LYe8V,3Q4/4Npk1/4p1pp/4q3/3p4/1P4PP/P4n1K/8 b - - 2 37,d4d3 d8g8 g7f6 g8h8 f6e7 h8e5,1241,al en sp
LvvGR,3n4/p1k1K3/1p1p1P2/8/3P4/P1P5/8/8 b - - 3 42,d6d5 f6f7 d8f7 e7f7 c7d7 f7f6,1215,en ve
KQVSa,2r1r1k1/1Q4p1/2p1n2p/3pR3/8/2N5/PPP2qPP/4R2K w - - 0 25,e5e6 f2e1 e6e1 e8e1,1279,gr mt
7PQwT,r4rk1/pp1b3p/1q1Pp1p1/5n2/8/2BQ1N2/PP2K1PP/1BR4R w - - 1 21,h1e1 d7b5 d3b5 b6b5,1284,fe
Bg7ls,r1b1k1nr/1p3ppp/2n1p3/p2pP3/8/P1Q2N2/2P1KPPP/RNq2B1R b kq - 3 11,g8e7 b1d2 c1a1 c3a1,1264,ge
6V68r,2kr4/p1p2p1p/2Q3p1/q7/6P1/P1b4P/1PP3R1/1K6 w - - 0 27,c6c3 d8d1 b1a2 a5d5 c3b3 d5g2,1211,en ga
EjaYz,2r4r/pp1kpp2/2pp1n2/4P3/2PP4/2N1q3/PP4PP/R2Q1R1K w - - 1 18,e5f6 h8h2 h1h2 c8h8 d1h5 h8h5,1227,al mt op
9b9Sn,3R4/1p1Nr1pk/p1p4p/2Pp4/1P1n4/P6P/6PK/8 b - - 5 33,d4c2 d7f8 h7g8 f8g6 g8f7 g6e7,1294,ab en
0BiXY,1r4k1/2pq1pp1/3p3p/8/4Q1P1/1pP2P1P/1P6/2K1R3 b - - 0 26,g8f8 e4h7 f7f6 h7h8 f8f7 h8b8,1217,en sp
4FemV,7r/BP6/4k3/1K2p3/4P3/6p1/8/8 b - - 4 51,e6d7 b7b8q h8b8 a7b8 g3g2 b8a7,1291,en ve
29zdq,5rk1/Q1P2bpp/8/4p3/4N3/4R3/Prq2PPP/R5K1 w - - 3 24,e3c3 b2b1 a1b1 c2b1 c3c1 b1c1,1210,ga gr mt
FpgB5,r1bq1rk1/pppnpp2/5bpp/3PN3/3Q1P2/2NB4/PPP3PP/2KR3R w - - 3 14,d4e3 d7e5 f4e5 f6g5 e3g5 h6g5,1285,fe
4XX7J,3r1rk1/pp4pp/2p1n3/5p1q/6b1/2NPB1Q1/PPP2PPP/R4RK1 w - - 0 16,e3a7 f5f4 g3g4 h5g4,1236,ge
JIB1z,3r4/8/p2kPr1p/1p2RPpP/PKp5/8/P4R1P/8 w - - 1 34,e5c5 a6a5 b4b5 d8b8 b5c4 b8b4 c4d3 d6c5,1207,al en op
4scuC,b4rk1/7p/2p3p1/P6r/1P6/2R1P2p/2P3P1/2BR2K1 w - - 0 36,g2h3 h5g5 g1h1 c6c5 e3e4 a8e4,1202,ab en
JayOJ,8/8/1pN1p3/1P1k3p/7r/p1K5/R7/8 w - - 0 49,a2a3 h4h3 c3d2 h3a3,1255,en sp
1AlBS,1q3r1k/1p4pp/4P1p1/3R4/p5P1/7P/PP1Q4/1K6 b - - 0 31,b8c8 e6e7 f8f1 d2d1 f1d1 d5d1 c8e8 d1d8 h8g8 d8e8,1296,en fe op ve
CvV1u,4r1k1/p3qppp/1p3b2/3p4/PP4Q1/2r2NB1/5PPP/4R1K1 w - - 0 22,e1e7 c3c1 f3e1 c1e1 e7e1 e8e1,1257,gr mt
8VbcC,4rrk1/6p1/p1Q4p/q2BPp2/5n2/P7/5P1P/R2R2K1 b - - 0 26,f4d5 d1d5 a5d5 c6d5,1295,ge
4dBmm,r1bq1rk1/pp1nb1pp/2p1p3/8/2BPPn2/2N2NP1/PP3P1P/R2QK2R b KQ - 0 11,f4h3 c4e6 g8h8 e6h3,1251,ga
9EYiP,r6k/pp4pp/2n5/2bNp3/8/P1P5/1P3rPP/R1BR2K1 w - - 0 18,b2b4 f2d2 b4c5 d2d1,1271,ab
0sa2E,7Q/8/p7/1p1pk1p1/4p1q1/2P1P1P1/PP5K/8 b - - 2 45,e5f5 h8c8 f5f6 c8g4,1252,al en sp
Gvmyp,8/5k2/6PK/7P/8/3b4/8/8 b - - 0 63,d3g6 h5g6 f7f8 h6h7,1295,en ve
HWxWA,r5k1/pN1P2pp/1b1B1p2/2pq4/6Q1/1P6/P5PP/7K b - - 1 33,d5b7 g4e6 g8h8 e6e8 a8e8 d7e8q,1294,en gr mt
It1w3,4k3/8/4p3/7P/5P2/3R1K2/1r1p2P1/8 w - - 0 41,g2g4 b2b3 d3b3 d2d1q,1274,al en fe
Lyqse,r3kb1r/1pp1pppp/p1bq1n2/3pN3/3P1B2/4P3/PPP2PPP/RN1QK2R w KQkq - 2 8,e5f7 d6b4 c2c3 b4b2 f7h8 b2a1,1208,ge
FPHCn,2k1rb1r/1p3ppp/p2q1n2/Q7/P1p2Pb1/6N1/BPPB2PP/R4RK1 w - - 0 17,a2c4 d6d4 g1h1 d4c4,1234,ga
AnnLu,4r2k/2p3pp/1pQp2q1/8/4bP2/P1P5/1P1N2PP/6RK w - - 2 23,c6c7 e4g2 g1g2 e8e1 d2f1 e1f1 g2g1 f1g1,1268,en mt op
Lxt7b,2b1q3/1p2rk1p/2pp1bp1/p4P2/P1PN4/2P2QPP/5RBK/8 b - - 2 35,e7e3 f5g6 h7g6 f3f6,1227,ab
8RQ1x,8/1p3R2/p2Pk2p/4r3/7P/3K4/6r1/2BR4 w - - 1 38,f7b7 e5d5 d3c3 d5d1,1222,en sp
2skeZ,8/8/6p1/2k1K1P1/p7/1p6/P2N4/8 w - - 0 41,a2b3 a4a3 d2e4 c5b4,1255,en ve
1uzFE,7Q/p2kn1p1/8/1R1q1p2/5P1b/P2P4/6PP/2R3K1 w - - 1 39,c1c5 d5d4 g1h1 d4a1 b5b1 a1b1 c5c1 b1c1,1227,en gr mt
C3piE,r2r1n2/1p1b2kp/pq4p1/b4pP1/2BN4/2P1B3/PPQ2P1R/1K5R w - - 1 23,d4f5 d7f5 c2f5 g6f5 e3b6 a5b6,1241,fe
2nzeM,r3k3/p4p1p/2pp1rp1/4pP2/4P1P1/2N5/PPP2K1P/3R4 b - - 0 24,a8d8 g4g5 f6f5 e4f5,1267,en ge
F82FT,1r3rk1/p3bppp/4p3/R7/2PPq3/4nN2/3Q1PPP/2R3K1 w - - 0 23,f2e3 e7b4 d2e2 b4a5,1285,ga
6zTxH,5R2/3b2pk/2p4p/3P4/1p3Np1/1B1Pq1P1/1PP4P/7K b - - 0 30,e3e7 f8h8 h7h8 f4g6 h8h7 g6e7,1243,al en ga op
CTvmr,2r3k1/ppp2Rpp/8/8/2Bb4/3P4/PPbN2PP/7K b - - 0 18,b7b5 f7c7 b5c4 c7c8,1216,ab en
3q7sn,3Q4/pkp2p1p/1p1p4/1N1b4/7P/2P1r3/qPK5/3R3R b - - 2 27,d5h1 d8c7 b7a6 c7a7 a6b5 a7a2,1260,en sp
DLC2f,8/8/5p2/5Bk1/8/4K1P1/5n1P/8 b - - 1 48,g5f5 e3f2 f5g4 f2g2,1273,en ve
9xgYG,4r2k/p1r3pp/1p6/4N2n/3Pq2b/2P2RP1/PP1B2KP/4R3 b - - 1 28,e4c2 e5f7 c7f7 e1e8 f7f8 f3f8,1268,ab gr mt
1dQoF,1r4k1/6pp/p2p4/2pN4/2P2P2/P2P3P/4r3/2B2RK1 w - - 2 32,f1f2 e2e1 f2f1 e1f1 g1f1 b8b1,1244,en fe ga
F6mnN,3r1b1k/1pqrnp1n/p3b2p/4pNp1/2p1P1P1/2P1B2Q/PP3PNP/R3RBK1 b - - 3 24,e7f5 g4f5 e6d5 e4d5,1252,ge
I7rng,2r5/kp3R2/pn1Q4/3p4/8/1B1q4/PP1Br3/K2R4 w - - 2 35,d2a5 d3d1 b3d1 c8c1,1255,mt op
DgHJ7,2k5/7r/1R6/8/r4BK1/6P1/7P/8 b - - 12 48,a4a5 b6b8 c8d7 b8b7 d7e6 b7h7,1245,en sp
D4Q4g,2r5/4K1pk/2N4p/1Pn3p1/6P1/4PP1P/8/8 b - - 3 53,c8c7 e7d6 c5e6 d6e6 c7b7 c6d4,1233,en ga ve
9OOfy,3r1k2/R7/2Q1p2p/4Pqp1/1P3p2/2N5/5PPP/6K1 w - - 1 34,c6c7 f5b1 c3b1 d8d1,1241,en gr mt op
9F3xt,q3r1k1/5ppp/p7/1p3PQ1/1Prp4/P7/6PP/3R1RK1 b - - 0 27,a8d8 f5f6 d8f6 f1f6,1221,en fe
ALHxC,8/6B1/8/2kp3P/1p2p1P1/p3K3/8/8 w - - 0 41,g7a1 b4b3 h5h6 b3b2 a1b2 a3b2,1294,en ge
1yEH7,2r3k1/pp3ppp/2b1p3/1B2P3/P2r4/3P4/5PPP/R1R2K2 w - - 2 27,c1c3 c6g2 f1g2 c8c3,1204,ab en
GqMKQ,8/4p3/3p1p1k/2pP1P2/4Pq2/2Q3NK/6P1/8 w - - 4 57,c3c2 h6g5 h3h2 f4h4 h2g1 h4g3,1232,al en
0lOy3,4r1k1/5p2/p2p2b1/1p2p1q1/2r1P3/P1P2P2/1P3Q2/1K1R3R b - - 1 26,g8f8 h1h8 f8g7 h8e8,1262,al sp
LA3iV,3r2k1/r5bp/4R1p1/p3B3/1p6/3nPBP1/5P1P/3R2K1 b - - 0 37,d3e5 d1d8 g8f7 f3d5,1253,ve
16ex9,2rk3r/6pp/p4p2/2q1pP1Q/1p1b4/2P5/PP5P/1K1R1B1R w - - 0 24,c3d4 c5c2 b1a1 c2c1 d1c1 c8c1,1220,gr mt op
BKxXG,r1b2kr1/ppp1q1p1/2n2n1p/4p3/1P6/N1P1B1Q1/P5PP/R4RK1 b - - 1 19,c8e6 e3c5 e7c5 b4c5,1217,fe
7PlKs,1r3rk1/p1qbbpp1/Q2p3p/2pBp3/4P3/P3BP2/1PP3PP/R4RK1 w - - 3 17,a1b1 d7b5 a6b5 b8b5,1280,ga ge
9qAy7,r1b2r1k/3q2p1/p1pbp3/5p2/3N4/2PQ4/PP3PPP/R1B1R1K1 w - - 2 18,d4e6 d6h2 g1h2 d7d3,1223,ab
2N6QP,8/7p/7P/1p1pkP2/4n1K1/4P3/8/4B3 b - - 0 46,e4d6 e1g3 e5e4 g3d6,1265,al en sp
1pBce,8/2R5/2p5/2p2k2/2Pp4/1P2r3/P4K2/8 b - - 6 44,f5e4 c7e7 e4d3 e7e3 d4e3 f2e1,1257,en ve
C4ZLq,rnb2k1r/pp3ppp/3p4/q2P4/8/P7/B2nQPPP/R3R1K1 b - - 1 17,c8d7 e2e7 f8g8 e7e8 d7e8 e1e8,1269,gr mt op
F5zgI,r1b2r2/pp3p2/3kp2p/3q4/2Np3Q/P1PB4/2P3PP/6K1 b - - 6 29,d6c6 d3e4 c6d7 e4d5,1234,fe
Clw4Y,r6r/1p1nkpQ1/1q2p2n/pP1pP1N1/Pb1P2P1/7P/1B1N1P2/R4RK1 w - - 1 21,d2f3 a8g8 g7h8 g8h8,1230,ge
C7d0h,r2qkb1r/pb1n1ppp/1p2pn2/2p5/3PNP2/2PB1Q2/PP4PP/R1B1K1NR b KQkq - 2 9,f8e7 e4f6 e7f6 f3b7,1207,ab
5KnIR,2r4r/6RP/5K2/4p3/6P1/k7/1p5R/8 b - - 0 56,b2b1q g7a7 a3b3 a7b7 b3c3 b7b1,1208,en sp
HuNHT,r4rk1/p2q1p1p/Qp1b1p2/2p5/4p2N/2P5/PP3PPP/R4RK1 b - - 1 18,d6h2 g1h2 d7g4 g2g3,1278,ve
Cm5e8,2r3k1/6pp/p7/1pq1p3/4P2Q/3r4/PP1R2PP/1K5R w - - 0 27,d2d3 c5c2 b1a1 c2c1 h1c1 c8c1,1288,en ga gr mt op
0Q2iY,r1bqk2r/1p1n1ppp/p2bpn2/4N3/2Bp1P2/8/PPP3PP/RNBQR1K1 w kq - 1 10,d1d4 d6c5 d4c5 d7c5,1213,fe
MX0j3,2k4r/pp3ppp/3rp2n/2p2q2/Q1p2P2/2N5/PP4PP/R1B2RK1 w - - 0 17,a4a7 d6a6 a7a6 b7a6,1292,ge
I5nRQ,r3r1k1/ppp2ppp/2p5/4P2n/3q4/2NB1PPb/PPP4P/R2QR2K b - - 2 15,e8e5 d3h7 g8h7 d1d4 e5e1 a1e1,1219,ab
Cjzeq,4r1k1/5p1p/6p1/1pR5/8/1PQP2q1/2P2N2/4rK1R w - - 13 37,c3e1 e8e1 f1e1 g3e3 e1f1 e3c5,1238,al en ga
8ThMl,r7/1p4pp/4k3/1PP5/3p4/6P1/6KP/5R2 w - - 0 31,g2f3 a8f8 f3e4 f8f1,1283,en sp
IveML,8/6pp/5p2/8/3KPP2/r2R3P/6k1/8 b - - 2 58,a3d3 d4d3 f6f5 e4e5,1249,en ve
LxIMT,2kqQr1R/1b1p4/pp1bp3/4n1B1/P1p1P3/2N5/1PP3PP/5BK1 w - - 4 24,g5d8 d6c5 g1h1 f8f1,1252,al gr mt
919A8,2r2r2/5pbk/p2p2pp/1p1B4/4P3/4QP2/Pq3BPP/2R2RK1 w - - 0 23,f2g3 g7d4 e3d4 b2d4,1280,fe
7yHHF,2r4k/5qpp/p1rp1p2/Qp1Np3/PP1nP3/3R1P1P/1P4P1/3R3K w - - 0 30,d5c3 d4b3 a4b5 b3a5,1283,ge
1ssSA,r1b2rk1/ppbp1ppp/2p4q/4n3/3BP3/1BN5/PPP1QPPP/3R1RK1 w - - 6 14,d4e3 e5f3 g2f3 h6h2,1267,mt op
09sy0,3r2rk/1p3p1p/2pb1p2/p4q2/2P4Q/1P2P1PP/5PB1/1R1R2K1 w - - 2 32,b1b2 d6g3 f2g3 d8d1,1261,ab
FcInr,2r5/5pkp/p5p1/2r2b2/4p3/1P2PB2/P3NPPP/2R1K2R w K - 0 23,f3e4 c5c1 e2c1 c8c1 e1d2 c1h1,1231,sp
8G2V4,8/8/p1k1b3/2pp2p1/P2p1pP1/NP1P1P2/1KP5/8 b - - 6 47,e6g4 f3g4 f4f3 a3b1 f3f2 b1d2,1295,en ve
IDmm1,2k1r3/pppb4/3P3p/6p1/8/P5B1/1Pq2PPP/RN2Q1K1 w - - 1 22,e1c3 c2d1 c3e1 e8e1,1211,gr mt
Ai3Zx,r1b1k2r/1p1pbp1p/p3p1pB/4q2n/4N1Q1/3B4/P1P2PPP/R3R1K1 b kq - 1 14,e5f5 e4d6 e7d6 d3f5,1289,ab fe
F0H6F,rn1qkbnr/1b3ppp/p1p1p3/1p2N3/P1pP4/4PQ2/1P1N1PPP/R1B1KB1R b KQkq - 1 8,f7f6 f3h5 g7g6 e5g6 h7g6 h5h8,1280,ge
3STQ7,r2q3r/1p1b1pk1/p3p1p1/3pPnB1/8/2bQ1N2/PP3PPP/R4RK1 b - - 1 19,f7f6 g5f6 d8f6 e5f6,1269,ga
DhTCf,7r/kpq5/p1p2p2/2Pp2p1/3Pb3/R4NPr/1P2Q2P/R5K1 b - - 3 32,g5g4 a3a6 b7a6 e2a6 a7b8 a6a8,1207,mt op
5VuUQ,rnb2rk1/pp2ppbp/3p1np1/6P1/3NP3/2N1B3/PqP1BP1P/R2QK2R w KQ - 0 10,g5f6 b2c3 e3d2 c3d4,1215,al
5mLpT,6k1/Q7/4p1p1/2p5/4KP2/2B4P/PP4q1/8 w - - 3 40,e4e5 g2d5 e5f6 d5f5 f6e7 f5f7 e7d6 f7a7,1251,en sp
DVF0A,8/8/6p1/3N1p1p/2p2P2/6P1/2K3kP/8 w - - 3 51,d5e7 g2h2 e7g6 h2g3 c2d2 h5h4,1292,en ve
0attP,3r3k/1p1b1Qbp/p5p1/3R4/8/8/PP2q1PP/3R3K w - - 0 27,d5d7 e2d1 d7d1 d8d1 f7f1 d1f1,1212,en gr mt
4A7aK,6r1/p7/q1pkp2Q/3p2p1/1p1P4/1P4N1/2PK4/8 b - - 2 29,a6b6 g3f5 d6c7 h6h7 c7b8 h7g8,1262,en fe ga
KDQ2f,7r/1kp3pp/1p3p2/p1p5/2r2P2/2P1R2P/PP3RPK/8 b - - 0 27,h7h6 b2b3 c4c3 e3c3,1237,en ge
096L2,6k1/p5p1/4p1Np/3pPp1P/2bq3B/6P1/2Q2PK1/8 w - - 2 45,c2a4 c4f1 g2f1 d4a4,1371,ab en
665u0,8/pp4k1/2p3p1/6q1/3P1r1p/2P1P1nP/PP3Q1K/7B w - - 0 33,f2f4 g3f1 f4f1 g5g3,1306,en mt op
IFrqA,r3kb1r/pp2n1pp/2p3n1/5b2/8/1B1P2N1/PPP2PPP/R1B1K2R b KQkq - 0 12,e8c8 g3f5 e7f5 b3e6 c8c7 e6f5,1353,ga
1iqWH,2krr3/p1p2p1p/Q7/6p1/4q3/P6P/2P2P2/R4KR1 b - - 2 24,c8d7 a1d1 d7e7 d1e1 e4e1 f1e1,1391,en fe
8FMPA,8/3k4/3P4/pNP5/P7/1r5P/6PK/2n5 b - - 4 46,c1d3 c5c6 d7c6 b5d4 c6d6 d4b3,1378,al en ga
1lt1m,8/p7/1p3k2/2p5/2P3R1/1P3K2/P6r/8 w - - 0 53,g4g2 h2g2 f3g2 f6e5,1359,en ve
0PsFn,8/6bk/3p2p1/3Qp3/2PpP3/5q2/8/Q4K2 w - - 4 48,f1e1 f3h1 e1f2 h1a1,1383,en sp
1WP42,rn3rk1/pp5p/3p1qp1/2pPp2b/2P3P1/3B1P1N/PP2Q2P/R3K2R b KQ - 0 16,f6h4 h3f2 h5g4 f3g4,1319,ge ve
5xTQk,r1b3k1/6pp/p3p3/1p1q4/3pN3/5Q2/PP4PP/5RK1 b - - 3 26,c8b7 f3f7 g8h8 f7f8 a8f8 f1f8,1387,en gr mt op
7cSr9,2k2b1r/ppp3pp/5p2/5b2/4N3/2NPBP2/P3KP1P/q4B1R b - - 1 17,f5e4 f1h3 c8b8 h1a1,1357,ab
IN26z,2rn4/1b3pbk/p2p2pp/1p1P4/1P1NP3/PNq3P1/5Q1P/3R1BK1 w - - 7 28,d1c1 g7d4 b3d4 c3c1,1308,fe
0iCjC,7r/p7/1p2k3/2p1n3/PP1p2rp/8/2PQ3P/4R2K w - - 0 28,e1g1 g4g1 h1g1 e5f3 g1g2 f3d2,1322,al en ga
4fLdb,8/5rk1/p1nr3b/4p2R/1pP3pR/1P2P3/P3KPP1/8 b - - 8 36,g7g6 h5h6 g6g7 h6d6,1370,en sp
82ITo,4r1k1/pp1r1ppp/2p1p1n1/q7/PbPPQ3/1P2BN1P/3R1PP1/3R2K1 w - - 13 23,d2d3 f7f5 e4f4 g6f4,1391,ge
I3IsA,5rk1/5Rpp/1p6/1P6/3pp1Q1/6P1/2q2P1P/R5K1 b - - 0 36,f8f7 a1a8 f7f8 g4e6 g8h8 a8f8,1331,al en gr mt
J2Bwp,r2q4/pp4pk/2p3Np/5Qb1/8/8/PPn3PP/5R1K b - - 5 22,c2e3 g6f8 h7g8 f5h7,1321,ab mt
5Aaoh,4r2k/4P1p1/p2Q3p/4Bp2/4b3/6K1/4r3/8 b - - 2 44,e2c2 d6h6 h8g8 h6g7,1367,en fe mt
ETi9J,1b6/8/p3k3/1p1N4/2pPK3/P7/1P6/8 w - - 1 44,d5f4 b8f4 e4f4 e6d5 f4e3 a6a5,1384,en ve
3HVuT,r7/2bPkp2/p1P3pp/1p6/8/5K2/6PP/3R4 b - - 12 41,e7d8 d1e1 c7b6 e1e8 d8c7 e8a8,1366,en sp
HNnWb,r3kbnr/ppp1pppp/2n5/6Bq/8/3P1NR1/PPP1NP2/R2QK3 b Qkq - 5 12,e8c8 e2f4 h5h1 g3g1 h1g1 f3g1,1353,ge ve
26U52,5r1k/1Q6/1p4p1/2p1b2p/P2p2nP/1P1Nq1PN/1B2P1K1/4R3 w - - 2 32,d3e5 f8f2 h3f2 e3f2 g2h3 f2h2,1345,ga mt op
Ht0I8,1kr5/1p4QP/5R2/n1qpp3/8/1P2P3/PP3P2/1K1R4 w - - 3 39,h7h8q c5c2 b1a1 c2d1,1396,ga gr mt
HF6Ni,2r1r1k1/p1q3pp/1p3n2/4P3/2PR4/5QP1/PB5P/4R1K1 b - - 0 25,e8e5 e1e5 c7e5 d4d8 c8d8 b2e5,1392,ab
AH2eF,1k1rr3/p1p3pp/1p2Q3/2b1P3/3q4/8/PPP2PPP/R1B2RK1 w - - 1 17,e6b3 d4f2 f1f2 d8d1,1380,fe mt op
0SheT,7k/4qp2/3p3p/4bR1N/P5Q1/4PK1P/1r4P1/8 w - - 3 39,a4a5 e7b7 g4e4 b2f2 f3f2 b7e4,1351,al en
BGYRL,4R3/8/8/1pb2k2/5p1P/2P1p3/2r3P1/4BK2 b - - 0 47,f5g4 e8g8 g4f5 g8g5 f5e4 g5c5 f4f3 g2f3,1383,en sp
4BG2k,2rq2k1/Q3bppp/4b3/3pPp2/3P4/P4N2/1r1B1PPP/R4RK1 w - - 0 19,a3a4 c8a8 a7a8 d8a8,1388,ge
KAnS4,3rr1k1/ppp2ppp/8/8/5P2/3n1P2/PPQ2qPP/R1B2R1K w - - 4 26,f1f2 e8e1 f2f1 e1f1,1353,gr mt
AIUQA,r2qk2r/1b1p1pp1/ppn1p2n/4b2p/3NN3/2B1Q2P/PPP1BPP1/2KR3R b kq - 1 16,d7d5 d4c6 b7c6 c3e5,1340,ab
DlmDl,7r/p1p2kbp/1p3N2/8/8/1P6/P1P4P/3K2R1 w - - 1 29,f6d5 h8d8 c2c4 c7c6 d1e2 c6d5,1392,en fe
5ZRS0,3r1r2/1bp2pk1/1b6/p1p1P1p1/P1PpB3/1Nn3B1/1P3PP1/R4RK1 w - - 1 24,e4b7 c3e2 g1h1 f8h8 g3h2 h8h2 h1h2 d8h8,1355,al mt op
0rEBD,5r2/3p2kp/p2q2p1/1p1br3/3Q4/1B6/PP4PP/2R2R1K w - - 4 29,f1f8 d5g2 h1g2 d6d4 f8f7 g7h6,1365,ab ve
1FUOw,8/1pR5/8/k4pp1/1n6/1P3B1P/1K1r2P1/8 w - - 1 45,b2c3 d2c2 c3d4 c2c7,1387,en sp
2tdPm,7r/1p3p1Q/pqnkp3/3pb2B/6b1/4P3/PPPP1PPP/R1B1K1NR w KQ - 1 17,h7f7 g4h5 f7h5 h8h5,1301,ge
KZYKR,4kr2/p2n2pp/8/4P3/4QB2/3P4/P1q3PP/1R5K w - - 1 25,b1c1 c2c1 f4c1 f8f1,1397,en gr mt op
GdUKv,5k2/3Q1p2/3p2pp/1P1p4/2pPn2K/4P2P/2R3P1/7r w - - 0 31,b5b6 g6g5 h4h5 e4f6 h5h6 f6d7,1395,en ga
FoUqs,6nr/Q2bk1pp/3qpp2/3rp3/P7/1P6/2P2PPP/R1B2RK1 b - - 0 19,d5d1 c1a3 d1f1 g1f1 d6a3 a1a3,1337,fe
3Le03,1r3q2/5k1p/p3Rbp1/3p1p2/P2p1P2/1P1P4/2PBQ2P/7K b - - 2 31,b8b7 e6f6 f7f6 e2e5 f6f7 e5d5,1352,al en op
KrKo6,8/8/7p/4Q2P/2qp4/K1p5/2Bk4/8 w - - 6 61,e5h2 c4e2 h2d6 d2c2,1362,en ve
9pIPL,r7/P5p1/2k1p2p/2bp4/B4Q2/5N2/1q3PPP/6K1 b - - 6 28,c6b6 f4b8 b6a5 b8b2,1325,en sp
JfmZZ,r4rk1/pp3pp1/n1ppb2p/8/1PP5/2Q1P1P1/q4P1P/2R1KBNR b K - 2 17,a8c8 c1a1 a2a1 c3a1,1331,ge
9c9Lo,3r2k1/2q2p1p/p3pQp1/1p6/2P5/5P2/P2r2PP/1RR4K w - - 1 28,c4b5 c7c1 b1c1 d2d1 c1d1 d8d1,1384,en gr mt op
6IEDJ,6k1/pp4pp/3b1n2/2pN1Q2/3P4/8/PPP3PP/4qBK1 b - - 2 22,f6d5 f5d5 g8f8 d5d6,1338,en ga
FlqxL,2k3r1/pp3p2/3q3p/2p1Qp2/3p4/P2P1nrP/1PP2RP1/6RK w - - 0 26,e5d6 g3h3 g2h3 g8g1,1317,ab en mt
GGXKh,2r3k1/5p1p/4p1p1/3pP3/5P2/2nQ2P1/1q2N1KP/2R5 w - - 4 32,c1c3 c8c3 d3c3 b2e2,1324,en fe
5SQpc,Bn6/2k2p2/p1p1p3/7r/4N3/5P2/PP3K1n/3R4 b - - 7 32,b8d7 d1d7 c7d7 e4f6 d7d6 f6h5,1394,al en ga op
Ddow7,rn3rk1/pp2q1pp/2pb4/3b1B2/3P4/7P/PPQN1PP1/R1B2K1R b - - 1 16,d5g2 f1g2 e7g5 f5g4,1318,ve
KctKl,rn2k1nr/5pp1/p3p2p/1ppq4/8/1P1P2B1/P2QBPPP/bN2NRK1 b kq - 1 15,a1f6 e2f3 d5d8 f3a8,1333,sp
KjAMm,8/5k2/p3pr2/1p1pRp1p/1P1P1Pr1/2P2K1P/P7/4R3 b - - 0 32,g4h4 f3g3 h4f4 g3f4,1334,en ge
DwB6Z,5rk1/ppp3pp/3p3P/3Pnq2/Q7/2N5/PP4PP/R1B2BK1 w - - 1 18,c1d2 f5f2 g1h1 f2f1 a1f1 f8f1,1371,al ga gr mt
7K6tA,r2r2k1/p4ppp/1p2pb2/2nq4/3N4/1PB1PQP1/P4PKP/2RR4 w - - 7 19,d4c6 d5f3 g2f3 d8d1 c1d1 f6c3,1312,ab
2DxVb,r5r1/p4Rpk/7p/3p1P1N/2p2N2/8/P2n2PP/6K1 b - - 1 28,c4c3 h5f6 h7h8 f4g6,1332,en fe mt
51cKb,4r3/3R1Rbk/2p2rpp/q1P1p3/2Q5/6B1/5P1P/6K1 b - - 9 37,a5a1 g1g2 f6f7 c4f7,1382,ve
BF0I2,3r3k/pp4pp/8/8/5P2/P3Bq2/1P3P2/R1Q2K2 w - - 1 33,c1c3 f3h1 f1e2 h1a1,1349,en sp
J2tD1,r1b5/p4pk1/1p1p1q2/4n2Q/4P3/2PB4/P4PPP/R4RK1 w - - 0 20,d3c2 c8g4 h5g4 e5g4,1321,ge
CecEm,1r6/3bkpQ1/p1p1pp2/2Np4/3P1P2/4PR2/P2q2PP/6K1 w - - 3 28,c5d7 b8b1 f3f1 d2e3 g1h1 b1f1,1352,al en gr mt
0gAGg,1r1r2k1/p3pp1p/2p3p1/4qP1P/3pN1P1/1P6/PK1Q1R2/3R4 w - - 0 27,f2e2 d4d3 d2c3 e5c3 e4c3 d3e2,1316,ab
4OgKW,8/1p4p1/4k2p/p2p4/3PPRP1/1P6/2K2R2/q7 b - - 0 35,a1d4 e4d5 d4d5 f2e2 e6d6 e2d2,1352,en fe
BrpZR,8/R7/6p1/5p2/5P2/1b4K1/pk4PP/8 b - - 1 43,a2a1q a7a1 b2a1 g3h4,1388,en ve
CoRj1,r3k3/1p1q3r/p2p2Q1/3n1p2/3Pp1p1/4P1Pp/PP1N1P1P/R1R3K1 b q - 2 24,h7f7 g6g8 f7f8 g8d5,1317,sp
D5dV2,rn1qkb1r/1b3ppp/p4n2/4p3/2B5/2N5/PPPP1PPP/R1BQK1NR w KQkq - 2 7,d2d3 b7g2 g1f3 g2h1,1326,ge
MLMo6,4k1r1/pp3p1p/8/4Rp2/2P1p1q1/7Q/P4PPP/6K1 b - - 5 25,e8f8 h3h6 g8g7 h6d6 f8g8 d6d8,1370,en gr mt
2Rl5v,3r2k1/p1r1pp2/4b1p1/n6p/7P/B1P1R1P1/P3BP2/R5K1 w - - 3 22,a1d1 d8d1 e2d1 a5c4 e3e6 f7e6,1313,ga
D660T,rn3rk1/pbpp2pp/1p2p3/5p2/2PqP3/P2B2P1/1PQN2KP/R1B4R w - - 2 13,d2f3 f5e4 f3d4 e4d3 g2h3 d3c2,1392,ab ga op
08TCO,2brr1k1/p3bp1Q/1qp3p1/5R2/4B3/P1B5/1PP3PP/R6K b - - 0 21,g8h7 f5h5 h7g8 h5h8,1323,fe mt
HTXqo,8/p6p/k3N3/8/2r1p1P1/7P/2K5/2R5 w - - 1 39,c2d2 e4e3 d2d1 e3e2 d1e2 c4c1,1378,al en
30ZBU,8/3R4/p1p5/2k1N3/4pq2/5p2/PP1R4/5K2 w - - 2 43,e5f7 e4e3 d2c2 c5b6 f7d6 e3e2,1330,en ve
Ckglo,r1k2b2/pp1b3p/2p1n3/5B2/8/2P5/PP1N2PP/4RK2 b - - 1 23,e6c5 e1e8 c8c7 e8a8,1341,fe sp
EWlDW,1r3rk1/p2R1ppp/1q2pb2/1Bp5/P1P4P/6P1/1PQ2P2/R5K1 b - - 0 20,a7a6 a4a5 b6d8 d7d8,1380,ge
CVoB3,2r1r1k1/5pp1/p2q2n1/1pN1n2Q/1P2R3/P6R/2P3PP/6K1 b - - 0 26,e8e7 h5h7 g8f8 h7h8 g6h8 h3h8,1306,gr mt op
IkEwq,6k1/R4p2/1pb3p1/2p5/2P1qB1p/1Nb1P1QP/5PP1/6K1 w - - 0 36,g3f3 e4b1 g1h2 c6f3,1344,ab ga
KfFmf,5r1r/2Q2pk1/p3p1p1/1pp5/4N3/P2Pq3/BPP3PP/5R1K w - - 4 27,e4d6 h8h2 h1h2 f8h8,1322,al mt op
BljGE,3R4/8/8/7P/8/2p1k3/7r/4K3 w - - 3 51,d8e8 e3d3 e8d8 d3c2,1384,en ve
JruhP,6k1/ppp2pp1/3P2n1/3P2K1/3Q4/P5RP/1P3P2/2q5 w - - 1 30,g5h5 c1h6 h5g4 h6h4 g4f3 h4d4,1308,en sp
K7yQw,2kr1b1r/1pp3p1/p5n1/3P3p/4pB2/1P6/P3BPPP/R2R2K1 w - - 2 19,f4g3 h5h4 e2g4 c8b8 g3c7 b8c7,1385,ge
AcpW7,r1bqrk2/ppp3p1/1b4B1/5pNQ/8/8/PP3nPP/R1B2R1K w - - 1 18,f1f2 e8e1 f2f1 e1f1,1379,gr mt
JnAJ9,8/p7/8/1p2k2K/6p1/P1P2b2/6RP/8 w - - 2 50,g2d2 g4g3 h5h4 g3g2 h4g3 g2g1q,1374,ab en
JdYg5,r3k2r/ppp2ppp/3bbq2/3nN3/2P1Q3/8/PP1P1PPP/RNB2RK1 b kq - 0 11,f6e5 e4e5 d6e5 c4d5 e6d5 f1e1 e8c8 e1e5,1321,fe
23IFh,rnb2b1r/pp2kppp/4pn2/1B1pN3/5B2/5Q2/P2NKPPP/q6R b - - 1 12,a1h1 f3a3 e7d8 e5f7,1393,al mt
40Nf5,r5k1/1q3pp1/pP2pn1p/P2p4/8/3QP1P1/5P1P/1R3BK1 w - - 3 32,d3a6 a8a6 f1a6 b7a6 b6b7 f6d7,1347,en ve
544gz,r4r2/pp5p/2p3p1/3p1kb1/4p3/1BB2pNP/PPP2K2/4R3 b - - 3 25,f5f4 c3d2 f4e5 d2g5,1302,al sp
BPcXw,5b2/8/1R3kpp/5n2/5P1P/5KP1/8/8 b - - 4 46,f8d6 g3g4 f5h4 f3g3 f6e6 g3h4,1375,en fe ge ve
2BTyx,5rk1/p1Q2Rpp/1p4n1/4r3/8/8/P1P1q1PP/5R1K b - - 0 26,f8f7 c7f7 g8h8 f7f8 g6f8 f1f8,1380,en gr mt
LegXj,6k1/6pp/p7/1P1p1p2/3P4/2P1KNPq/1P5P/R7 b - - 0 27,a6b5 a1a8 g8f7 f3g5 f7f6 g5h3,1355,en ga
7AYZN,8/8/1p6/p4k2/PPR1p2r/8/3K4/8 w - - 0 44,b4a5 e4e3 d2e3 h4c4,1398,ab en
B01My,7r/1bp3k1/p2qp1p1/1p3p2/8/PBP2N2/1P2QPKP/R7 w - - 1 25,g2g1 b7f3 e2f3 d6h2 g1f1 h2h1 f3h1 h8h1 f1e2 h1a1,1382,sp
4jXx7,r4rk1/p2b1ppp/2p1pn2/3p4/N2P1P2/8/Pq2BPPP/2RQ1RK1 b - - 3 14,b2a2 c1a1 a2a1 d1a1,1336,ge
FGvQq,3k4/5B1p/3P1Pp1/2p1K1P1/2P4P/p7/b7/8 w - - 1 42,e5d5 a2c4 d5c4 a3a2 f7g6 a2a1q,1367,en op
BIAMs,4r1k1/1p2nppp/8/qP1p4/3p1Q2/1p1P4/2P2PPP/1N2R1K1 w - - 0 20,e1e7 a5e1 e7e1 e8e1,1347,en gr mt op
J46dJ,r5k1/1p1r1pp1/4P2p/8/1R1P4/3qBN1P/5PP1/1R4K1 b - - 0 31,f7e6 f3e5 d3b1 b4b1,1341,ga
8VX8p,r4rk1/1ppb1pp1/p2p1qnp/3Pn3/2P1P3/1B3N1P/P4PP1/R1BQR1K1 w - - 3 15,c1b2 e5f3 d1f3 f6b2,1380,ab
J6Khl,8/6k1/r4np1/1Np5/2PpPPpP/Pr1P4/3R2K1/5R2 w - - 0 41,g2g3 f6e4 g3g4 e4d2,1346,en fe
6p39E,7k/1p5p/p2p2q1/P1pP4/2Nb1P2/5QK1/1P1Br3/5R2 w - - 3 40,f3g4 e2g2 g3g2 g6g4,1385,al
724NN,r5k1/qQ4pp/2P2p2/3p4/2bP4/3N4/5PPP/2R3K1 b - - 2 35,a7b7 c6b7 a8b8 d3c5,1379,en ve
KU5yx,r2qkbnr/pp1b2pp/3p4/3Qp1N1/2B1P3/8/PPP2PPP/R4RK1 b kq - 0 11,d8g5 d5f7 e8d8 f7f8 d8c7 f8a8 d7h3 g2g3,1396,al sp ve
Ky6rJ,b7/P2k4/KP6/8/3P4/8/8/8 b - - 0 65,d7c6 d4d5 c6d5 b6b7 a8b7 a6b7,1302,en ge
Bjngg,r5k1/2N1pr1p/3p2pB/2pP4/4Q3/8/q5PP/1R4K1 w - - 2 27,c7a8 a2f2 g1h1 f2f1 b1f1 f7f1,1306,en gr mt op
ATdFm,2rq1Rk1/3n2bp/b3p1p1/p5P1/Np6/3N4/PP1BQ3/1K1R4 b - - 0 25,d8f8 e2e6 f8f7 e6a6,1312,ga
JLGTZ,8/8/p3p2R/5p2/P1N3kP/2P3br/1P3K2/8 w - - 3 46,f2e3 g3f4 e3d4 f4h6,1367,ab en ga
MESQQ,4rr2/ppp3bk/6pp/3Rn3/4N1q1/1BP1P3/PP6/2KR3Q b - - 1 25,g4f3 e4g5 h7h8 g5f3,1328,fe
6ZiZ6,4k1q1/1p6/bp6/4Q1P1/8/P7/5KP1/8 b - - 6 40,e8d8 e5b8 d8e7 b8g8,1397,en sp
Ca3TA,1r6/2p2pkp/pp1pbqp1/2r5/2P5/QP4PP/P3PPB1/2RR2K1 w - - 0 21,a3a6 c5a5 a6a5 b6a5,1330,ge
E09b5,Q5k1/2q2ppp/p4n2/1p2r3/8/8/PP3PPP/4R1K1 b - - 0 23,f6e8 a8e8 e5e8 e1e8,1311,en gr mt
Ln7UJ,4r1k1/p1pq1ppp/2pb4/8/4n3/2N5/PPP2PPP/R1BQ2K1 w - - 2 15,c3e4 d6h2 g1h2 d7d1,1345,ab
FOa5V,r2k1bnr/pppbpppp/8/1N2n2q/8/1P1Q1N2/P1PP1PPP/R1B1KB1R w KQ - 1 9,f3e5 h5e5 f1e2 e5a1,1326,fe ga
6Xuwo,5r1r/4R3/3pQpk1/p1pP2p1/1p6/6P1/PPq2NKP/8 b - - 2 37,c2f5 e7g7 g6g7 e6f5,1380,al en
7xaNz,8/2p5/1p4R1/p1kP1p2/P1Pr3P/4K2P/8/8 b - - 2 41,d4c4 g6c6 c5d5 c6c4 d5c4 h4h5,1386,en ve
MZPva,8/8/2K3kp/1p2Qp1P/5P2/8/8/3q4 b - - 0 58,d1h5 e5e8 g6f6 e8h5,1375,al en sp
Mm96M,2r2rk1/p4ppp/6b1/qpp1R3/6P1/PBPP3P/2R2P2/3Q2K1 b - - 0 21,a5a3 c2a2 a3a2 b3a2,1324,ge
5t5Bv,4r1k1/pp3ppp/7q/8/3p2n1/1P1Q4/PB3PPN/2R4K w - - 1 29,d3g3 h6c1 b2c1 e8e1 h2f1 e1f1,1324,ga mt op
43QH4,2r3k1/p2Q1ppp/P1r1pb2/R2p4/1P1P4/2Pq4/5PPP/2R3K1 b - - 8 29,c6c3 d7c8 c3c8 c1c8 f6d8 c8d8,1313,gr mt
1ue9A,1r4k1/p2n1pp1/2Q1pn1p/2bp1P2/2q5/2N3P1/PP2RPBP/R5K1 w - - 0 18,f5e6 c5f2 e2f2 c4c6,1340,ab
IRizG,4rrk1/4q1pp/2p1Npb1/p2p4/3P4/P4QP1/1P3P1P/2R1R1K1 w - - 1 24,e6f8 e7e1 c1e1 e8e1 g1g2 g6e4,1381,fe
5Zb1I,5rk1/p1N2p2/1r4pp/4b3/Q2pPP2/1P5q/P3B2P/2R2RK1 b - - 0 24,e5c7 c1c7 h3e3 f1f2,1301,ve
MRpVw,8/pp1kbp2/8/3p4/P4pQ1/1K6/RP1r4/2r5 b - - 7 39,d7c6 g4c8 c6d6 c8c1 d2d3 b3c2,1367,en sp
DspVK,r1qb1rk1/5ppp/p1p1p1b1/3pPn2/1P1P1QP1/2P2N1P/5P2/R1B1RNK1 b - - 2 20,f5h4 f3h4 d8h4 g4g5 h4g5 f4g5,1394,ge
DRBYh,Q7/5rpk/2p2q1p/8/8/P3P3/1r3PPP/2R2RK1 w - - 5 30,c1c6 f6f2 f1f2 b2b1 c6c1 b1c1 f2f1 c1f1,1385,en mt op
0ABBc,4r1k1/pp2qppp/8/8/1nPr2Q1/N7/PP3PPP/R4K1R w - - 0 16,g4d4 e7e2 f1g1 e2e1 a1e1 e8e1,1361,gr mt op
LzJ7b,4r3/6k1/p2q1p2/2pPrRp1/6Qp/1P6/P6P/3R1K2 b - - 5 33,d6d7 f5g5 f6g5 g4d7,1391,ab en
LMAff,r4r1b/1pkbR3/4R2p/p1p2ppB/P1Pp4/1P5P/5PP1/6K1 b - - 4 30,a8e8 h5e8 f8e8 e7e8 d7e8 e6e8,1384,fe
MQsfb,1r3rk1/pB2n1pp/4p3/2p1P3/q7/6P1/P3QP1P/1R3K1R w - - 0 23,f1g2 b8b7 b1b7 a4c6 g2h3 c6b7,1320,al ga op
2JO3w,8/8/p6k/P1K5/2P4r/8/8/8 b - - 0 55,h4c4 c5c4 h6g6 c4c5 g6f5 c5b6 f5e6 b6a6 e6d7 a6b7,1344,en ve
3RDFr,r5k1/5ppp/1p2bq2/p7/3P4/Pn6/1PQ2PPP/RBR3K1 b - - 2 22,b3a1 c2h7 g8f8 h7h8 f8e7 h8a8,1337,sp
F4fPe,8/2q2pkp/Qp1pr1p1/2r5/2P5/1P4P1/P2R1P1P/2R3K1 w - - 1 28,c1d1 c5a5 a6a5 b6a5,1354,en ge
IpgMF,1k1rr3/ppp2p1p/8/2b2Bp1/3q1p2/1P3R2/P1Q3PP/3R3K w - - 4 20,d1d4 e8e1 f3f1 e1f1,1334,gr mt
6vTeZ,3rr2k/pp3Q2/7p/1P3B2/5b1P/2qP4/4pPK1/1R4R1 b - - 1 31,c3g7 f7g7 h8g7 g2f3 g7h8 f3f4,1377,ab
I7cI9,5rk1/ppp3p1/2n2p1p/3r4/7R/2K5/PPB2PPP/4R3 b - - 3 26,f8d8 c2b3 g8h7 b3d5,1368,en fe
25v5Q,r1r2k2/2b1Rpp1/p2p3p/2p5/2P5/1P4B1/P7/4R1K1 b - - 0 36,a8b8 e7c7 c8c7 g3d6 f8g8 d6c7,1397,al en ga
1KaCD,4rrk1/pp4p1/2p1q2p/7b/3p1B2/3P1PP1/PPP3QP/R4RK1 w - - 5 21,f1e1 e6e1 a1e1 e8e1 g1f2 f8e8,1311,ve
HUCJ2,8/5pBp/2p3p1/2k5/p1n3P1/P2K1P1P/8/8 b - - 6 34,c4a3 g7f8 c5d5 f8a3,1387,en sp
802Uc,r7/3b2kp/1pqbppr1/3p1p1Q/p2P1P2/P1PB2P1/1P1N3P/4RR1K w - - 7 24,d2f3 g6h6 h5h6 g7h6,1353,ge
FvRpO,2k5/1p2b3/p2p1r1p/3Qp1p1/4P3/2P3P1/Pq1N2PP/R6K w - - 0 26,a1b1 b2b1 d2b1 f6f1,1338,en gr mt op
6mkC0,r1b1k1nr/1p3ppp/p3p3/q2p4/3nP3/P1BB1P2/1PP3PP/R2QK2R b KQkq - 0 12,a5b6 c3d4 b6d4 d3b5 a6b5 d1d4,1382,ab
Dbh6x,4r2k/pp1r2p1/2p1p1np/2b1P3/2Pq1BQ1/6R1/P4PPP/5RK1 w - - 0 29,g4g6 d4f2 f1f2 d7d1,1354,fe mt op
JWwjM,6r1/1pp5/p7/8/3Pkp2/2P5/P2K1RP1/8 w - - 0 37,d2e2 g8g2 f2g2 f4f3 e2f2 f3g2,1371,al en ga op
GCedW,3b4/8/4K3/p2N2p1/k4p2/2P2P2/6P1/8 w - - 0 50,c3c4 a4b3 c4c5 a5a4,1384,en ve
E6yVY,r3r1k1/3b1p1p/p2b2p1/1p1q2B1/1pnPR2Q/2P2P2/P1B3PP/R6K b - - 2 25,e8e4 c2e4 d5e6 e4a8,1381,sp
53UTa,r1b1kb1r/pp2nppp/1qn1p3/3pP3/N2P4/5N2/PP3PPP/R1BQKB1R b KQkq - 4 8,b6b4 c1d2 b4d4 f3d4,1356,ge ve
26Wz8,1k5r/pp1Qb2p/2p2p2/8/8/4B3/qPP3PP/3R2K1 b - - 3 25,h8d8 e3f4 b8a8 d7d8 e7d8 d1d8,1378,en gr mt
C5taL,rq6/8/k1prpQ2/pp6/4n1N1/bP2B2P/P1P2PP1/1K1R3R w - - 3 32,f6e5 d6d1 h1d1 b8e5 g4e5 e4c3,1368,ab
IKI3b,r5k1/ppp2pp1/2n3rp/3q4/2NP4/2Q1BN1P/PP3PP1/R5K1 w - - 1 18,c4e5 c6e5 d4e5 d5f3,1384,fe
3uH7i,r1bb1rk1/pp3p1p/5P2/2Q1P1p1/2P3q1/1P6/P1P3PP/3R1R1K b - - 0 26,b7b6 c5f8 g8f8 d1d8,1308,al mt
CIN00,4r2k/1p3p2/p6p/Pb1P1B2/6R1/8/1P4PP/6K1 w - - 0 32,b2b4 e8e1 g1f2 e1f1 f2e3 f1f5,1324,en sp
9kdfu,r2k3r/pp1BpNb1/7p/3q2p1/3PQ3/4P2P/b4PPB/5RK1 b - - 0 24,d5f7 e4b7 e7e5 b7a8,1348,ge
4dZVD,8/2k1q2p/p3r3/3Q1r2/1pP5/1P1P4/1P4PP/5RK1 w - - 0 33,f1f5 e6e1 f5f1 e7e3 g1h1 e1f1,1351,al en gr mt
5AixZ,5rrk/1b2q1pp/1p6/1P1p4/p2P2n1/3B2QP/P5P1/R4RK1 w - - 0 29,g3g4 e7e3 g1h2 e3d3 f1f8 g8f8,1315,ga
94i1f,r3k1r1/pp1qn1b1/3p3p/2pP1p2/4PB2/2N3Q1/PPP3PP/R4RK1 w q - 0 19,e4f5 g7d4 g1h1 g8g3,1354,ab
33Ery,7k/1p2q1p1/p1p4p/5b2/3P1P2/1BP2Q2/PP5P/1K6 w - - 1 28,b3c2 e7e1 f3d1 e1d1,1387,en fe mt
2D6Xg,8/Qpq2ppk/p2b3p/P1pP4/2P2P2/6BP/6P1/6K1 w - - 6 37,a7b6 c7b6 a5b6 a6a5 g3e1 a5a4,1337,en ve
CKB2L,8/8/6pp/2R2pk1/8/5P2/4K2b/8 w - - 0 45,e2e3 h2g1 e3d3 g1c5,1358,en sp
ALvfm,r2qk1nr/pbpp1ppp/1pnbp3/4N3/3P1B2/P3P3/1PP2PPP/RN1QKB1R b KQkq - 0 6,f7f6 d1h5 g7g6 e5g6 h7g6 h5h8,1356,fe ge
7MbKK,5rk1/2p3pp/3P4/2P5/3Qr3/8/1Pq3PP/4R1K1 w - - 0 30,d4e4 c2f2 g1h1 f2f1 e1f1 f8f1,1396,en gr mt op
LLKjc,5k2/pp1q4/8/8/1P1pN1P1/P2Qn3/8/2K5 w - - 3 32,e4f6 d7c6 c1b2 c6f6,1314,en ga
3Qum8,6k1/p4pp1/3B1n1r/5b1r/5P2/2PP2K1/P1P3B1/1R5R w - - 7 28,h1h5 f6h5 g3f3 h6d6,1305,ab
BweKt,6k1/6p1/p4pQ1/npNp4/3P4/1KP5/PP3qP1/8 w - - 5 31,b3a3 a5c4 a3b4 f2b2 c5b3 b2a3,1379,al en mt
BJmvB,r3k2r/5pRp/1p6/p1p5/1P2pn2/PBP4P/5P1P/2R1K3 w kq - 2 20,b3f7 e8f8 g7g4 f4d3,1361,en ve
G1g9R,8/4k3/2P2P2/1p1K4/8/p7/8/8 b - - 0 51,e7f6 c6c7 a3a2 c7c8q a2a1q c8h8 f6f5 h8a1,1378,en sp
5N8re,6rk/4b2p/p4np1/1p2p3/2p1P3/5P1B/PPP1Nq1P/1K3QR1 b - - 5 28,f2h2 g1h1 h2h1 f1h1,1398,ge
EdY03,2r5/pp2Qp1k/6pP/3qP3/8/8/PPr5/K2R3R w - - 0 32,e7f6 d5d1 h1d1 c2c1 d1c1 c8c1,1370,en gr mt op
D255P,6k1/p3q1p1/2p5/8/5Q2/3P1RKP/P3r3/8 b - - 0 29,e2a2 f4c4 g8h8 c4a2,1309,en ga
5xJyV,3q1kr1/p4p1p/PpNb4/8/8/2B3pb/1PP1BP1P/R2R2K1 w - - 0 26,c6d8 g3h2 g1h1 h3g2,1399,ab mt
2kYak,7r/1b1k2p1/p2b1p2/1p1p3p/3BP3/P7/1P2B1PP/3R2K1 b - - 0 22,d5e4 d4c5 b7d5 d1d5,1339,en fe
EtURT,2k3rr/1bp1q3/1p1pp3/p2P4/P1P1R1n1/2PB1NP1/2Q2PKp/7R b - - 2 28,e6e5 e4g4 g8g4 d3f5 c8b8 f5g4,1376,al ga op
Mv4nS,r2qkb1r/ppp2ppp/2n1p1n1/4P1N1/2PP4/8/PP2Q1PP/RNB2RK1 b kq - 0 11,d8d4 c1e3 f8c5 e3d4,1370,ve
CVwh2,3k4/7R/6p1/KBr5/1P2b3/8/P5PP/3r4 b - - 0 28,c5c7 h7h8 d8e7 h8e8 e7f6 e8e4,1393,en sp
IhTyd,r3kbnr/pp3ppp/4q3/2p1N3/3p4/3P4/PPP1QPPP/R1B2RK1 b kq - 3 11,f7f6 e2h5 g7g6 e5g6 h7g6 h5h8,1347,ge
H0Dhh,5r1k/2p2Rpp/p2b2q1/1p1Qn3/4P3/8/P1P3PP/5R1K b - - 0 24,f8f7 d5a8 d6f8 a8f8 f7f8 f1f8,1337,en gr mt
Mf7UW,3k1b2/p6Q/3qp3/4B3/3Pp3/4P2p/PP3PbK/2R3R1 w - - 3 38,e5d6 f8d6 f2f4 e4f3,1355,ab en mt
Ea85p,2kr3r/pppqbppp/2np4/3n2P1/3P3P/3Q1N2/PPP5/2KR1B1R b - - 0 15,h7h6 f1h3 d7h3 h1h3,1344,fe
HMAWI,5r1k/pb1q3P/5pQ1/2p5/8/1P1P3P/P3R1P1/7K b - - 10 34,d7h7 g6h7 h8h7 e2e7 h7h6 e7b7,1337,al en ga
3lFj7,8/8/8/p4ppk/P7/1P5K/6P1/8 w - - 0 55,h3g3 f5f4 g3f3 h5h4 f3f2 g5g4,1364,en ve
CfDnJ,8/1p6/2p5/3P4/p1P5/r6k/5KR1/8 w - - 1 59,d5c6 a3a2 f2e3 a2g2,1318,al en sp
Lg2HX,rnb1k2r/pp2pp2/1qpp1bpp/8/2PPP3/P1N2N1P/1P3PP1/R2QKB1R b KQkq - 0 9,b6b2 c3a4 b2a1 d1a1,1314,ge
0QPvf,2Q4k/p5pp/2p5/3q4/8/7P/5rP1/1R5K b - - 2 32,d5g8 b1b8 f2f1 h1h2 g8c8 b8c8 f1f8 c8f8,1377,en gr mt
5fZeN,6k1/p4r1p/1pQ1p1pP/2n5/8/2n2P1N/PPq2P2/KR5R w - - 0 33,b2c3 c2c3 b1b2 c5b3 a2b3 c3c6,1371,ab
KPy5H,2r3k1/R4Rbp/3p2p1/1p5n/3PP3/5P2/4NBPP/2r4K w - - 1 26,e2c1 c8c1 f2g1 g7d4,1382,fe
6OJjD,5k2/2p2r1R/8/8/8/8/8/1K6 w - - 0 40,h7f7 f8f7 b1c2 f7e6 c2c3 e6d5,1342,en ve
IAa8X,2r2rk1/pb3ppp/1q2p3/p3N3/3Pp3/P3P2P/1P3PP1/R2Q1RK1 b - - 1 17,b6b2 a1b1 b2a3 b1b7,1358,sp
Kb1NK,4r2r/Q1bn1pp1/2k1pnb1/1ppp4/7P/1P2PN2/P2P1PB1/2KR3R w - - 2 26,d2d4 e8a8 a7a8 h8a8,1397,ge
EIv7j,1k4r1/1p3pr1/p2p4/P2Qpq2/1PP2b1p/7P/1R3PP1/3R1B1K w - - 8 28,b4b5 f5h3 g2h3 g7g1,1339,mt op
5lPst,r5k1/R4ppp/1B1Qpb2/7q/8/6P1/6KP/8 b - - 10 36,a8a7 d6b8 f6d8 b8d8,1352,en ga gr mt
CxM6l,k7/1p2RK2/p2q4/2pB4/7P/8/P7/8 b - - 1 48,a8a7 e7b7 a7a8 b7d7 d6d5 d7d5,1307,ab en
BIRpP,1r2b3/4R3/1b1ppRnk/8/2P4P/1P6/P5P1/5K2 b - - 5 39,b6d8 e7e8 d8f6 e8b8,1363,en fe
90x9j,r7/pp1k2p1/1b1Np3/4q3/2QnN1p1/8/PP2nPPP/3R1RK1 w - - 2 23,g1h1 e5h2 h1h2 a8h8,1303,al mt op
Jere6,8/8/5p1P/3k4/rB3K2/3p4/PR2b3/8 b - - 0 59,a4b4 b2b4 d3d2 b4b1,1392,en ve
4eb23,r2q1rk1/p1p3pp/1nQbp1b1/1N1p1p2/5P2/4P1N1/PP1P2PP/R1B2RK1 w - - 0 14,d2d3 g6e8 c6c2 e8b5,1383,sp
BdCSf,rn1qkb1r/pbpp1ppp/1p2p3/8/3Pn3/1P1BPN2/P1P2PPP/RNBQK2R w KQkq - 2 6,b1d2 e4c3 c1b2 c3d1,1399,ge
BL1rZ,4r3/p4ppk/5n1p/q1pp4/P5b1/1P1P1Q2/N1P1RPPP/4R1K1 w - - 11 24,f3g4 a5e1 e2e1 e8e1,1329,gr mt
04SC7,2r2rk1/1p3pp1/p1nq3p/2Rpp3/3P4/P2QPN1P/1P3PP1/5RK1 w - - 0 18,f1c1 e5e4 d3b3 e4f3,1345,ga
2ZLcw,r1b2rk1/pp3pb1/n5p1/3pp1Pp/1P1qP2P/P1NQ1P2/4B1K1/R1BR4 w - - 0 20,d3d4 e5d4 c3d5 d4d3 e2d3 g7a1,1324,ab
DvOSJ,6k1/6p1/3q2p1/8/7Q/4n1NP/6PK/8 w - - 7 40,h4e4 e3f1 h2g1 f1g3,1339,al en fe
CEm0B,8/8/4k2p/2p1P3/4K1P1/8/8/8 b - - 0 48,e6f7 e4d5 f7e7 d5c5 e7e6 c5d4,1371,en ve
6TWAV,8/2p2kp1/p2b4/5B2/3P1B2/2P2bP1/P2KrP1P/R5R1 w - - 5 30,d2c1 d6a3 c1d1 e2a2 d1e1 a2a1 e1d2 a1g1,1380,ab sp
4838f,r2k3r/pppbq2p/8/3Q1p2/1nP1p3/3pPPP1/PP4BP/3RNRK1 w - - 1 18,d5b7 d7c6 b7c6 b4c6,1367,ge
0hzhH,5r1k/p6p/2p3pQ/2qr4/8/1P1B4/P1P2PPP/5RK1 w - - 5 26,d3g6 c5f2 f1f2 d5d1 f2f1 d1f1,1396,en mt op
FQ4aG,r5k1/6pp/2p1P3/p7/2Pq4/1P6/PB2Q1PP/1r2b2K w - - 0 34,b2d4 e1f2 e2d1 b1d1,1319,ab en gr mt
0Ltyj,1r1r2k1/p3Rp1p/6p1/8/P1B5/1Pb2P2/4K3/1R6 b - - 1 35,d8e8 c4f7 g8f8 e7e8 b8e8 f7e8,1395,en ga
3Bn3N,r1bk1b1r/p4p2/2p2N2/3p1q2/2p2B2/2NP2Q1/PPP4P/R5K1 b - - 3 22,f5f6 f4g5 f6g5 g3g5,1347,fe
6Y47I,4r1k1/5p2/6pp/p1p5/5P2/1P1Q2P1/Pq5P/2R3K1 w - - 1 28,d3c2 e8e1 c1e1 b2c2,1372,al en
G2R0v,1Q2K3/8/4q2p/8/6k1/8/1P6/8 w - - 15 58,e8d8 e6g8 d8c7 g8b8 c7b8 h6h5 b2b4 h5h4,1337,en ve
7o4wr,8/1R6/p5pk/2P4p/1P3n1r/8/P1B5/5K2 w - - 0 43,c5c6 h4h1 f1f2 h1h2 f2g3 h2c2,1300,en sp
J2llr,Q1b1kbnr/1p1q1ppp/2p5/1N1n4/4p3/2P5/PP1P1PPP/RNB2RK1 w k - 0 11,b5a7 d5b6 a8b8 f8d6 b8d6 d7d6,1364,ge
MMIds,4r1k1/5p1p/8/p2Pb1q1/1p3p2/1P3Q1P/P5BK/4R3 b - - 1 35,e8c8 e1e5 g5e5 f3g4 g8f8 g4c8,1371,en ga op
D6HO8,3r1rk1/p1p3pp/2p5/8/3Q2b1/6R1/PPq2PPP/R5K1 w - - 2 18,d4g4 c2f2 g1h1 f2f1 a1f1 f8f1,1363,en gr mt op
1PU68,rn1q1rk1/3b2p1/p2p4/2pP1pp1/2P1B2P/4Q3/PB3PP1/R3K2R w KQ - 0 19,e4d3 f8e8 e1g1 e8e3,1355,fe
2woL6,r4rk1/ppp2ppp/5n2/4Q3/2B5/2N5/PPPq2KP/R4R2 w - - 1 15,f1f2 d2f2 g2f2 f6g4 f2g3 g4e5,1384,al ga op
ME0d4,rr4k1/5p2/b1p2P2/p2p1p1Q/N2P4/6q1/PP5N/1R5K b - - 2 28,a6d3 b1g1 d3e4 h2f3 e4f3 h5f3,1322,fe ve
6RbCZ,8/B4p2/8/PK1nk3/1P4p1/7p/5P2/8 b - - 1 45,h3h2 a7b8 e5d4 b8h2,1310,en sp
48EEC,r1bqk2r/1p3pbp/p1n1pNp1/8/3P4/3B1N2/PP3PPP/R1BQ1RK1 b kq - 0 11,d8f6 c1g5 f6g5 f3g5,1360,ge
HsfeI,r5k1/p1pQ2pp/2p5/4P3/7q/8/PpP3PP/5RK1 b - - 0 22,a8d8 d7f7 g8h8 f7f8 d8f8 f1f8,1330,en gr mt op
8iThV,r2qr1k1/p4pp1/2pbbn1p/8/1p1R4/3B3P/1PPQNPP1/2B2RK1 b - - 1 20,c6c5 d4d6 d8d6 d3h7 f6h7 d2d6,1399,ab op
J3AyJ,8/kpp2ppp/8/8/Q7/2P2qNb/PP4rP/3R3K b - - 2 36,a7b8 d1d8 h3c8 d8c8 b8c8 a4e8,1392,al en mt op
KoJzU,8/p5p1/6k1/1K2R2p/4PPrP/8/8/8 w - - 1 44,e5g5 g4g5 f4g5 g6f7 b5a6 f7e6,1322,en ve
ELMOL,8/8/3b2k1/5pr1/7p/5K1P/6Q1/8 w - - 1 59,g2d2 g5g3 f3f2 d6c5 f2f1 g3g1 f1e2 g1g2 e2d1 g2d2,1319,en sp
8Fyvt,7R/8/5kp1/5p2/4p2P/4P3/5PK1/r7 w - - 1 56,h8h6 f6g7 h6h8 g7h8,1374,en ge
HI04h,5Q2/1p4pk/2p1r1qp/8/1P1P4/R4N2/5PPP/6K1 w - - 1 30,a3e3 g6b1 f3e1 b1e1 e3e1 e6e1,1397,en gr mt
BAmRG,3r1rk1/3q1ppp/5b2/QN6/P1p5/6P1/5PBP/1RB2K2 w - - 0 27,c1e3 d7d3 f1g1 d3b1,1394,ga
K7DAV,r1b4r/ppqkb1p1/2n1p1Bp/3p1p2/3P1P2/1PP1P1P1/2Q3P1/RN2K1NR w KQ - 0 16,b1d2 c6b4 c2b1 c7c3,1388,ab
58K2W,6Q1/1p6/p3kqp1/3p1p1p/4rP2/4P1R1/6PK/8 b - - 9 44,f6f7 g3g6 e6e7 g6g7 f7g7 g8g7,1380,en fe
B2OAj,r3k1nr/1pp2ppp/p1p5/4N3/4bPPq/7P/PPPPQb1K/RNB1R3 w kq - 6 13,e2e4 h4g3 h2h1 g3h3,1319,al mt
Kgnxp,r1b2rk1/4pp1p/pq4p1/3N4/3b4/3B4/PPPQ1PPP/R3K2R b KQ - 0 15,d4f2 d2f2 b6a5 d5c3,1373,ve
7ebUO,r2q1k1r/2pbnBpp/5p2/4b3/7B/1Q2P3/PP3PPP/R2R2K1 b - - 3 23,a8b8 d1d7 b8b3 d7d8 f8f7 d8h8,1377,sp
JbXwB,2r1k2r/pp1b2pp/2n1pb2/3p1n2/3P4/P3BNP1/1qN1BPKP/1R1Q3R b k - 1 16,b2c3 e3d2 c3c2 d1c2,1368,ge
63R4I,8/Q3Npbk/6pp/5p2/8/8/Pr1q1PPP/5RK1 w - - 2 29,a7a8 d2f2 f1f2 b2b1 f2f1 g7d4 g1h1 b1f1,1397,al en gr mt op
Mt7rH,6k1/R4pbp/6p1/5b2/4p3/1r3P2/PP2B1PP/6K1 w - - 0 29,a2b3 g7d4 g1f1 d4a7,1351,en ga
8WaTn,1r1r2k1/5p1p/bq2p1p1/p1b1P3/2Pp1P2/1P1Q2P1/P2BR1BP/R5K1 w - - 4 22,a1b1 a6c4 d3c4 d4d3,1305,ab op
354MD,r2qr1k1/1b3pp1/pn3P1p/1p4N1/2ppP2Q/P7/BPP3PP/4RRK1 b - - 0 20,h6g5 h4g5 d8f6 f1f6,1325,fe
4S9DP,2b2r2/6k1/3Q1pq1/1pp1p2p/4P2B/1PP1n2N/1P4P1/5RK1 w - - 1 38,d6e7 f8f7 h4f6 g6f6 f1f6 f7e7,1380,ve
LMjGm,2k5/ppp2pp1/8/4P3/8/P2B2P1/r2rP2P/R3K2R w KQ - 3 20,a1d1 d2d1 e1d1 a2a1 d1d2 a1h1,1312,al en sp
8Bvyx,1r3rk1/bpp1npp1/p2p1qbp/4p3/PP2P1P1/1BPP1N1P/5P2/R1BQ1RK1 b - - 2 16,c7c6 g4g5 f6f3 d1f3,1341,ge
7xKtp,3r2k1/1Q3ppp/p7/3N4/3q2b1/6P1/PPr2R1P/5RK1 b - - 0 29,d8d5 b7f7 g8h8 f7e8,1304,gr mt
4aBWG,5rk1/3b2pp/p3p3/3p2RP/3r1Q2/8/P6K/1B4R1 b - - 0 31,d4f4 g5g7 g8h8 g7h7,1307,en ga mt
Clnqz,rnbq2k1/p3bRp1/1p1p4/2pPp1pQ/2P1P3/2NBB3/PP4PP/6K1 b - - 1 18,d8e8 f7g7 g8g7 h5e8,1301,ab
8ymDw,r2qkb1r/pp2pppp/2n2n2/2N2b2/3P1B2/p4N2/2P2PPP/R2QKB1R b KQkq - 4 9,b7b6 f1b5 b6c5 b5c6,1383,fe
JEa5W,8/8/6pp/1p5k/3P1Q1P/Pq6/6PK/8 w - - 0 41,f4f3 b3f3 g2f3 h5h4 d4d5 h4g5,1398,en ve
82xem,r1b1k2r/3n1pbp/p1q1p1p1/2p1P3/1N6/3B2B1/PPP1QPPP/R3R1K1 b kq - 2 15,c5b4 d3e4 c6c7 e4a8,1371,sp
3LinI,1rbqnrk1/2n2pb1/pp4pp/2pPp3/Q1P1P3/P1NBBP2/4N1PP/1R3RK1 w - - 2 17,a4c6 c8d7 c6b6 b8b6,1386,ge
4bv44,3r2k1/pp3ppp/5n2/8/2P5/6Q1/Pq2NPPP/1R4K1 w - - 0 22,e2c3 b2b1 c3b1 d8d1,1361,en gr mt op
470dy,R7/6pk/1p2r1qp/8/8/6P1/5P1P/4Q1K1 w - - 12 43,e1d2 g6b1 g1g2 b1e4 f2f3 e4a8,1332,en ga
4axl3,8/8/8/4p3/5b1k/6r1/P3R1BK/8 w - - 4 59,a2a4 g3e3 h2g1 e3e2,1314,ab en
0ReqM,1r3rk1/1p1qp1bp/p2p2p1/2p2bN1/P1P2PP1/3P3P/1PQ1N1BK/5R2 b - - 0 23,f5e6 g5e6 d7e6 g2d5 e6d5 c4d5,1319,fe
EUmzo,r1bk2nr/pppp1p1p/8/8/2QP1q2/5R2/PPP3PP/4R2K b - - 0 17,f4d2 e1e8 d8e8 c4f7 e8d8 f7f8,1355,al mt op
DsCoE,8/8/p3p1p1/k1p5/P1P2PKP/8/8/8 b - - 0 40,a5a4 g4g5 a4b4 g5g6 b4c4 h4h5,1367,en ve
1b8nk,5k2/1q3p1R/4p3/2P5/2K2n2/8/8/7R b - - 4 48,f8e7 h7f7 e7f7 h1h7 f7f6 h7b7,1309,al en op sp
CUvFD,r2q1rk1/pp1bbppp/3p4/2p1n2Q/2B1P3/P1NP4/1PP3PP/R1B2RK1 w - - 1 12,c4a2 d7g4 h5g4 e5g4,1377,ge
7JYlq,r3r2k/ppp2Qpp/2n5/6q1/3P2P1/2P5/PP4P1/4RRK1 b - - 2 23,g5g6 e1e8 a8e8 f7f8 e8f8 f1f8,1353,gr mt op
GyDUN,8/p7/2P2pkp/8/5K2/3Q3P/P1n2b2/4q3 b - - 1 59,g6h5 d3f5 h5h4 f5g4,1357,en ga mt
LEDYd,8/q7/P7/8/5Rpk/5B2/6PK/8 b - - 0 57,a7a6 f4g4 h4h5 g4a4,1374,ab en
BR8dR,8/8/8/p1kq4/P7/KR6/1PB5/8 b - - 4 56,c5d6 b3d3 d5d3 c2d3,1367,en fe
09JvN,8/p1p3p1/1kp2p2/6p1/2PK2P1/1P1P4/5P2/8 b - - 2 36,c6c5 d4d5 g7g6 d5e6 b6a5 e6f6,1304,en ve
IKIP2,8/6pk/8/1pQ2P1p/1P3K1P/8/4q3/8 w - - 0 39,c5d6 e2h2 f4e3 h2d6,1352,en sp
ITShL,q3k2r/p2b1ppp/3p1b2/8/3QP3/8/PPP2PPP/RN2K2R w KQk - 0 13,d4d5 a8d5 e4d5 f6b2 e1d2 b2a1,1395,ge
3jJUH,r3kr2/ppp1bq2/2n1R3/3P2P1/4p1Q1/4P3/PPPB2PP/R5K1 w q - 1 19,d5c6 f7f2 g1h1 f2f1 a1f1 f8f1,1300,ga gr mt op
IUc8X,r4k2/1pp1pB1R/6p1/p4b2/3N1br1/8/PPP5/1K1R4 b - - 3 24,a8d8 d4e6 f5e6 d1d8,1367,ab ga mt
Gnnfl,b4r2/Q1R2pk1/p3p1pr/p2p4/3N1P2/4PB1P/1q4P1/6K1 b - - 3 30,h6h8 d4e6 g7g8 e6f8,1350,fe
LjTzn,rnb2rk1/ppp1qppp/4p3/8/8/3B1Q1N/PPP2PPP/1K1R3R b - - 7 12,b8c6 d3h7 g8h7 f3h5 h7g8 h3g5 e7g5 h5g5,1314,al op
3ea0m,r1b2knr/1p4pp/p1np1pq1/3Np1B1/4PP2/3B2Q1/PPP3PP/2KR3R w - - 0 15,f4f5 g6g5 g3g5 f6g5 d5b6 a8b8,1335,ve
5K11g,2k5/pp6/2r2pp1/P2R3p/1RpK1P1P/2P3P1/1P2r3/8 w - - 3 40,b4c4 e2d2 d4e3 d2d5,1377,al en sp
HsXSk,1rb5/Rp2k3/1PP1pn2/1p1p1p1p/3P1P2/3B2PP/8/6K1 b - - 0 35,f6e8 c6c7 e8c7 b6c7 b8a8 a7a8,1343,en ge
6HbjV,3r1rk1/1b2Qppp/p3p3/1p2Nq2/8/2N1R3/PP3PPP/6K1 w - - 4 25,e7b7 f5b1 c3b1 d8d1 e3e1 d1e1,1369,ga gr mt op
HC4SX,5bk1/pp4pp/n1p1qp2/P7/2nP2P1/1NP1r1NP/R4Q2/2R3K1 w - - 4 31,a2e2 e3g3 f2g3 e6e2,1322,ab al
IzujQ,r2q1rk1/p1p1b1p1/4Q2p/4B3/8/2nP4/PPP2P1P/R4RK1 b - - 0 17,g8h8 e6h6 h8g8 h6g7,1348,fe mt
JqgVt,8/pp6/5k2/2p1p1p1/2P1P2r/1P3K2/P5RP/8 w - - 0 39,g2f2 h4f4 f3g3 f4f2 g3f2 g5g4,1385,en ve
JLCc0,8/pR3p1k/6b1/7p/8/4bP1P/r3B3/5KR1 w - - 1 34,g1g2 a2a1 e2d1 a1d1 f1e2 d1d2 e2e3 d2g2,1319,en sp
I8Hyk,r1b1k2r/pp1pqppp/5n2/2b1P3/3Q4/5N2/P4PPP/RNB2RK1 w kq - 1 14,e5f6 c5d4 f6e7 d4a1,1308,ge
0PvJA,5r1k/p2Bn1pp/1p1QP3/8/5r1q/2P5/PP4PP/R3R2K w - - 4 31,d7c6 h4e1 a1e1 f4f1 e1f1 f8f1,1367,gr mt op
653A2,r4k2/3p1p2/p3qPn1/1p2p1Q1/2r1b1N1/1NP5/PP4PP/4RR1K w - - 4 27,b3d2 e4g2 h1g2 c4g4 g5g4 e6g4,1330,ab al ga
CIOKp,3R4/8/p7/8/4kp2/P1P2n2/1P3B2/2K4r w - - 4 39,c1c2 h1h2 c2b3 h2f2,1310,en fe
KebVU,r4q1k/p1p1p2p/1p1p4/5p2/2P1Nb1P/3P3P/PPQ1PK2/6R1 w - - 2 22,c2c3 f4e5 d3d4 f5e4,1397,ab en ve
33oWU,r5k1/pp3p2/2p3pR/2Prp1P1/P5b1/4BP2/4K1P1/R7 b - - 0 25,g4f5 a1h1 g8g7 h6h7 g7f8 h7h8 f8e7 h8a8,1343,en sp
9Ule0,8/p7/2p5/2P4p/1P1np1p1/4k2r/P4R1P/3BK3 b - - 16 45,h5h4 d1g4 h3g3 h2g3,1379,en ge
9uGeI,3k3r/pbpn1Q2/1p1p4/6P1/3P3q/2P5/PP3P2/2K1R3 b - - 4 29,h8f8 f7e7 d8c8 e7e8 f8e8 e1e8,1388,en gr mt op
53qFV,4r2k/2p3p1/3bq2p/p4p2/3B1P2/2P3PQ/P6P/1R4K1 b - - 1 28,e6e4 h3h6 h8g8 h6g7,1314,en fe mt
Izobi,1k3rr1/pp3p1p/2nNp3/4Pp2/P2p3q/1Q6/1P3PP1/1RR3K1 b - - 1 27,g8g2 g1g2 f8g8 g2f1,1368,ve
2Y1n6,8/5bk1/8/4p2p/5p1r/8/3Q2K1/8 b - - 0 73,g7f6 d2d8 f6e6 d8h4,1317,en sp
77BrC,r2q1r1k/pQpnbppp/3p4/n3p3/4P3/2PP1N1P/PP1N1PP1/R1B2RK1 w - - 1 12,b7d5 c7c6 d5b3 a5b3,1326,ge
9yJ0O,3r1rk1/pp3ppp/2p2n1n/3q2Q1/1P6/P1B1P3/3PNPPP/2R1K2R w K - 7 20,c3f6 d5d2 e1f1 d2d1 c1d1 d8d1,1371,gr mt op
LigoJ,8/2k5/p1p1R2p/P2n4/2Nr4/8/1P5P/7K w - - 0 38,c4e5 d4d1 h1g2 d5f4 g2f2 f4e6,1392,en ga
AYMFn,4r3/1p4k1/pq1pB1b1/2n3p1/4P3/2N1Q3/PPP5/2K4R w - - 1 27,e6d5 c5b3 c1b1 b6e3,1370,ab
7wlA2,r1bq1r2/ppp2pbk/6p1/3Pp2p/2PnP3/2NBQN2/PP4PP/2KR3R w - - 2 14,h2h3 g7h6 e3h6 h7h6,1372,fe
LGu7I,8/p3b1pp/1pb1kp2/3p4/3PP3/P1N2PB1/1Pr4P/1R4K1 b - - 0 30,c2d2 e4d5 c6d5 b1e1 e6f7 c3d5,1389,al en ga
MD8du,8/5k2/6RK/7P/8/8/8/6r1 b - - 10 74,g1g6 h5g6 f7f8 h6h7,1383,en ve
2FSLT,8/2R5/4Nbk1/5p2/5P2/1P1K2P1/r1B4p/8 b - - 1 48,h2h1q e6f8 g6h5 c7h7 h5g4 h7h1,1338,en sp
AcSnM,r4rk1/4Rpp1/p6p/qpp5/5B2/2N5/PPP1NPPP/3R2K1 b - - 0 19,b5b4 f4c7 a8a7 c7a5,1327,ge
AakiH,3Rrr1k/2p1Q1pp/p5bb/1p3p2/8/P4q1P/1PP5/1K1R4 b - - 7 29,f3c6 e7f8 e8f8 d8f8,1358,gr mt
Aof2T,r1b1k2r/p4ppp/2p1p3/3pn3/1b1q1BQ1/2NB4/PPP2PPP/R4RK1 w kq - 0 13,g4g7 e5f3 g2f3 d4g7,1392,ab
0GPSf,3r1k2/pp2qPpQ/n6b/8/2P1p3/8/PP4PP/5R1K b - - 0 28,e7f7 h7h8 f8e7 f1f7 e7f7 h8d8,1309,en fe
4hbtr,r5k1/p5p1/1p2pq1p/8/2nPQ3/2P3B1/PP4PP/R5K1 w - - 0 21,a1f1 f6f1 g1f1 c4d2 f1e2 d2e4,1357,al en ga op
LOotT,r3k2r/ppq2ppp/4p3/3p4/1n1P4/1P2BN1P/n1PQ1PP1/R1R3K1 w kq - 0 17,a1a2 b4a2 c1a1 a2c3,1397,ve
LVZ74,rn3rk1/p1b2ppp/2pqpn2/8/2BP4/1N4P1/PP2QP2/R1B1RK2 b - - 0 22,b8d7 c1f4 d6e7 f4c7,1335,sp
3MtVp,4rrk1/8/p2p1p2/1p1P1bpp/2pB1R1P/P1P2PK1/P4P2/R7 w - - 0 25,h4g5 f6g5 f4f5 f8f5,1380,en ge
FEskE,r5k1/1Q3ppp/pn2r1b1/8/4P3/5PN1/PP1q2PP/3RR1K1 b - - 1 25,d2b2 b7a8 b6a8 d1d8 e6e8 d8e8,1343,ga gr mt op
LXKi2,Q4rk1/5p2/7p/1p2b2P/6q1/5N2/PP3P2/1K5R w - - 0 28,a8d5 g4f5 b1a1 e5b2 a1b2 f5d5,1331,ab en
9ZVUY,r1q2r1k/p1p3p1/3b1n1p/3N4/4P2Q/8/PB3PPP/R4RK1 b - - 3 18,f6d5 h4h6 h8g8 h6g7,1388,fe mt
KaQP2,q5k1/4bppp/8/1Q1pN3/1p1PnP2/1Pp1P3/6PP/2B3K1 b - - 1 26,a8a1 b5e8 e7f8 e8f7 g8h8 f7f8,1396,al en ga mt
3NvbL,1r3k2/p4ppQ/7p/4p3/1r1p4/3Bq2P/PPP3P1/2KR1R2 w - - 6 21,d1d2 b4b2 f1f7 f8f7 d3c4 f7f6,1389,ve
LMVxB,r5k1/pp4pp/3p4/2p3n1/2P2P2/3P2Pq/PP2Q1K1/4RR2 w - - 0 23,g2f2 h3h2 f2e3 a8e8 e3d2 e8e2,1381,en sp
8mhHH,rr6/4kp2/2p2p1Q/2p1p3/q1PpP3/P2P4/R1P2PP1/4R1K1 w - - 1 27,f2f4 b8h8 h6g7 a8g8 g7h8 g8h8,1336,en ge
A4egK,r1b1r1k1/1ppp2pp/p4n2/3Nq3/4P3/5Q2/PPP3PP/3R1RK1 b - - 7 16,f6d5 f3f7 g8h8 f7f8 e8f8 f1f8,1376,gr mt op
0Jbwi,r2br1k1/qb1p1p1p/p2Pp1pB/n1p1P3/P1N2P2/2PB3Q/6PP/R4RK1 w - - 1 20,c4d2 c5c4 g1h1 c4d3 f4f5 e6f5,1322,ab
Fdm2Y,8/p3k3/1p1p2rp/1b2p2R/1B2P3/P2r1P2/1P5P/5R1K b - - 7 33,d3e3 h5e5 e7d7 e5b5,1353,en fe
CfwOE,5rk1/5p2/3R2p1/4p1Q1/4q1PK/2r5/5R1P/8 b - - 3 50,e4e3 d6g6 f7g6 g5g6 g8h8 f2f8,1340,al en mt op
MptzR,2r3k1/6pp/p1b2q2/1p1pr3/1P1Q1p2/P1N4P/5PP1/2R2RK1 w - - 0 27,c3d5 e5d5 d4d5 c6d5 c1c8 g8f7,1398,ve
0WWIw,8/8/2R2K2/7r/5P2/Pk4P1/2b4P/8 w - - 5 41,h2h4 h5h6 f6e5 h6c6,1384,en sp
EF2Md,r2qk1nr/ppp1pp1p/2npb1pB/4N1P1/5Q2/2P5/PP2PP1P/RN2KB1R b KQkq - 0 10,c6e5 h6g7 h7h6 g7h8,1391,ge
9OMiD,6k1/pp4pp/3Rp3/1q2Pr2/4QB2/1P6/P4RPP/2r4K w - - 1 26,f4c1 b5f1 f2f1 f5f1,1339,en gr mt op
6GOEP,3r1rk1/pp1n1ppp/1qp1b3/8/4N3/P1PQ3P/1PB2PP1/3RR1K1 b - - 6 24,d7c5 e4f6 g8h8 d3h7,1356,ab mt
64NSO,5rk1/5ppp/p7/2p5/P1Qp1q2/6PP/BrP2P2/4R1K1 b - - 0 25,f4d2 c4f7 f8f7 e1e8,1366,en fe mt op
BCsJK,2rb4/2N2kpp/p7/1p6/3n4/7P/PP3PP1/2R1R1K1 w - - 3 26,c7a6 c8c1 e1c1 d4e2 g1f1 e2c1,1354,al en ga
Cy08e,8/6p1/3pkp2/pK4p1/1p6/1P5P/P4P2/8 b - - 1 36,d6d5 b5a5 d5d4 a5b4 e6d5 a2a4 f6f5 a4a5,1371,en ve
AA433,2r3k1/1r2bpp1/p3pn1p/Pq1pB3/1PpP4/2P3Q1/3N1PPP/R3R1K1 w - - 6 27,e5f4 f6h5 g3f3 h5f4 f3f4 e7g5 f4g3 g5d2,1317,sp
IBdUf,r2r2k1/ppp2pp1/2n4p/7P/6bq/4B1P1/PPP1BP2/R2Q1RK1 b - - 0 19,h4h3 e2g4 d8d1 g4h3,1308,ge
EAKGn,3r1n1k/6pp/3Nr3/p1P5/5Q1q/P4p2/1P1B2P1/R2K1R1n b - - 1 34,f3g2 f4f8 d8f8 f1f8,1392,gr mt
EAfCw,r5k1/1pp2Rp1/3p2qp/4p3/1PQP4/2P3nP/6P1/5RK1 b - - 3 29,g3f1 f7f6 g8h7 f6g6,1362,ab en
2FMyS,3kr2r/R1p5/1pPp4/2bP1pp1/8/2B2P1P/P5K1/8 b - - 3 39,h8g8 c3f6 e8e7 a7a8,1361,en fe mt
7JnIl,5r1k/p1p3pB/1p2pq2/8/2P4r/4bP2/PPQ3PP/3R1R1K w - - 7 26,h7e4 h4h2 h1h2 f6h4,1325,al mt op
JIzMD,3n4/4k3/b2p3p/Np1Pp1pP/1P2PpP1/2PK1P2/8/8 b - - 8 39,d8b7 a5c6 e7d7 c6b8 d7c7 b8a6 c7b6 a6b8,1304,en ga ve
CCLP7,8/8/4R1pk/7p/5K1P/6P1/8/r7 w - - 3 40,e6e8 a1f1 f4e3 f1e1 e3f3 e1e8,1306,en sp
IStA1,4rrk1/p1p2p1p/1q4p1/4bB2/8/2P2Q2/P1P4P/R1B2K1R w - - 0 21,f5d3 e5c3 c1h6 c3a1,1386,ge
LqEpV,6k1/pp4pp/2b2pq1/8/2PB4/5P1P/P5P1/4Q1K1 b - - 0 25,g6d3 e1e6 g8h8 e6c8 c6e8 c8e8,1353,en gr mt
6diEx,3r1rk1/p4pp1/1p1p3p/3Nn3/2PRBn1q/5P2/PPQ2P1P/6RK b - - 11 21,f4h3 e4h7 g8h8 d4h4,1303,ab
ImsEq,2kr1bnr/pp4pp/2b1p3/3Nq3/1P6/P3B3/5PPP/2RQKB1R w K - 1 15,c1c6 b7c6 f1a6 c8b8,1375,fe
2S6fd,1k1r3r/ppp2p2/3p4/6p1/2PNR1Q1/1P6/P4qPP/4R2K w - - 3 24,g4g5 h8h2 h1h2 d8h8 e4h4 h8h4 g5h4 f2h4,1349,al ga op
IaSxb,r2qkb1r/ppp3pp/8/3pPb2/4pPn1/1B6/PPP3PP/RNBQ1RK1 b kq f3 0 10,g4h2 d1h5 g7g6 h5h2 f8c5 g1h1,1386,ga ve
DVOIO,8/1R3pK1/4kPp1/3p4/5P1p/4r3/8/8 b - - 1 44,h4h3 b7e7 e6f5 e7e3,1391,en sp
CK3Li,1n3rk1/5ppq/2p1p3/4P1R1/4P2n/P5RP/3PB1P1/2BK4 b - - 0 31,h4g6 g5h5 h7h5 e2h5,1351,ge
1AqSA,6k1/2q2ppp/1p4b1/1Pp1P3/2Pp4/r2B1Q1P/5PP1/4R1K1 b - - 0 27,a3d3 f3a8 c7b8 a8b8,1381,en gr mt
KhpFQ,1r2kb1r/2q3p1/Q1p1N1p1/3p1n2/3P1PpP/8/PPP5/1K2R2R b k - 0 23,c7d7 e6c5 f8e7 c5d7,1306,ab
65HPO,r4b1r/p1pk1ppp/2p5/1Q2p3/6q1/8/PPPP1PP1/RNB1K2R w KQ - 0 13,b5e5 a8e8 e5e8 d7e8,1356,fe
1UZB1,5Rkr/1p2p3/4N1p1/r2P3p/7b/7P/pPPK3P/5R2 b - - 1 32,g8h7 f1f7 h7h6 f8h8,1394,al en mt
GWimW,8/8/8/pK3k2/8/P7/8/8 b - - 5 56,f5e5 b5a5 e5d6 a5b6 d6d7 b6b7,1383,en ve
1hCMt,2r5/3R2p1/6P1/2P2p1p/1PK1k2P/p7/P7/4b3 b - - 8 54,e1h4 d7d4 e4e5 d4h4,1301,en sp
6NrIJ,rbr3k1/1p3p1p/p4p2/2p5/2PpR3/N2P2Pq/PP3P2/R2Q2K1 b - - 1 20,f6f5 e4h4 h3h4 g3h4,1323,ge
GcqAx,3rr2k/p2QR1pp/2R5/2p5/6B1/8/P2B1PPP/1q4K1 w - - 1 25,d2e1 b1e1 e7e1 e8e1,1359,gr mt
J0z1t,6k1/pp4pp/4q3/2Bnbr2/2Q5/2P4P/PP3PP1/3R2K1 w - - 4 23,c4d5 e5h2 g1h2 f5d5,1315,ab en
FISyP,r3k2r/3q1pp1/1pp2n1p/2bPp2b/PnB5/1Q1P1N1P/3N1PP1/R1B2RK1 b kq - 0 16,c6d5 c4b5 d7b5 a4b5,1370,fe
HbUmK,5rk1/pbp3pp/1p1p1q2/3P4/3NP3/2PB4/P5PP/5QK1 b - - 0 23,f6g5 f1f8 g8f8 d4e6 f8g8 e6g5,1369,al en ga op
FdNQy,8/2rk1pp1/4p2p/4P2P/8/2R2P2/5P2/6K1 w - - 0 35,c3c7 d7c7 g1f1 c7c6,1326,en ve
B9xIP,R6K/5k2/7P/8/8/p5r1/8/8 b - - 0 65,f7g6 a8g8 g6h6 g8g3,1383,en sp
8Efdr,r6r/pb1k1ppp/1p6/2b1P3/3p1PP1/P1N1Pp1P/1BP2K2/3RR3 b - - 1 23,d7e7 e3d4 c5d4 d1d4,1344,ge
EryMq,3Qr1k1/pp3p1p/2bP2pB/1q3p2/8/1P6/P4PPP/5RK1 w - - 2 27,d8f6 b5f1 g1f1 c6b5 f1g1 e8e1,1339,al en gr mt op
FhnI5,r1b1k2r/pppp1p1p/7p/3Pp2Q/1bP5/2N4B/PP3P1q/2KR2N1 b kq - 1 14,d7d6 h3d7 c8d7 h5h2,1396,ab
98n6v,r4rk1/2p1bppp/p7/1p6/3qNp2/1B1P3P/PPPQ1P1K/R5R1 w - - 0 17,d2f4 e7d6 f4d6 c7d6,1374,fe
7Bmy3,r2k4/2pb4/p5p1/1p2p1q1/1Q1n4/8/P4PPP/3R1RK1 w - - 2 27,d1d4 e5d4 b4f8 d7e8 f1e1 d8d7,1395,en ve
8W8QY,4r1r1/pbq2p2/6k1/5p2/P1pPpP1Q/1p2R2P/1P4P1/5RK1 b - - 2 29,f7f6 e3g3 g6f7 h4h7 f7e6 h7c7,1397,sp
IDsqf,8/kp1r1p2/1R1P2pp/1P2P3/6P1/7P/8/7K w - - 1 43,e5e6 f7e6 b6c6 b7c6 b5c6 d7d6,1305,en ge
1Thq5,1r4k1/ppQ2ppp/2n5/8/3q4/2N2P2/PPP4P/3R3K b - - 2 18,d4f2 c7b8 c6b8 d1d8,1391,en gr mt op
MOsR1,1r1q1rk1/2p2ppp/p1p2n2/4p3/1b2P1b1/2NP1N2/PPPB2PP/R3QRK1 w - - 5 12,f3e5 d8d4 g1h1 d4e5,1394,ga
M8WVx,r4rk1/1p3ppp/2p2q2/p2N4/1b6/1Q2P2P/PBP2PP1/3R1K2 b - - 3 18,f6d6 d5f6 g7f6 d1d6,1378,ab
L4ZfM,r3kb1r/p2nn1p1/1p2Q2p/3pP2P/2qP4/5R2/PPP2PP1/R1B3K1 b kq - 5 18,e8c8 f3c3 c4c3 b2c3,1313,fe
A9NHl,8/1R6/4p1p1/4k3/1p2r3/5K2/6P1/8 b - - 1 40,g6g5 b7b5 e5d6 f3e4,1383,al en
6OY5t,8/8/p7/2K2n2/kPP2P2/8/8/8 b - - 0 49,f5g3 b4b5 a6b5 c4b5 g3e4 c5c6,1394,en ve
CiSl2,r7/8/2bk1b1p/1p6/5p2/P1PB1P2/5K1P/1N2R3 w - - 2 33,d3e4 f6h4 f2f1 h4e1,1336,en sp
0YBFh,r4rk1/2pbqppp/p1np1n2/1p6/3NP3/1B6/PPP2PPP/R1BQ1RK1 w - - 0 12,f2f3 c6d4 d1d4 c7c5 d4f2 c5c4 b3c4 b5c4,1377,ge
7fCwj,4r1k1/pp1Q1ppp/2n2b1q/2p5/7P/1P1P2PK/P1P1r3/1R3R2 b - - 9 28,f6h4 d7f7 g8h8 f7f8 e8f8 f1f8,1326,gr mt op
6Qodj,5rk1/pb3ppp/1p2p3/8/2n5/P1P1PNP1/5PBP/3R2K1 w - - 1 23,d1d7 b7f3 g2f3 c4e5 d7a7 e5f3,1316,en ga
EmcWo,r1bqk1nr/pp1p2pp/3b1p2/2pPn3/4PB2/5N2/PP3PPP/RN1QKB1R w KQkq - 3 8,f1e2 e5f3 e2f3 d6f4,1393,ab
Mmb5F,r2qr1k1/1ppbbppp/p1np1n2/5N2/4P3/1BN3Q1/PPP2PPP/R1B2RK1 b - - 9 11,e7f8 f5h6 g8h8 h6f7,1372,al fe
83mwH,8/1p6/5k2/2pP2p1/P3K1P1/8/8/8 w - - 0 53,d5d6 f6e6 d6d7 e6d7 e4d5 b7b6,1373,en ve
BjvQ3,6k1/6p1/R4p1p/4p3/P3P1P1/5P1P/2R2K2/1r5r w - - 3 41,a4a5 h1h2 f2g3 h2c2,1342,en sp
8WNbG,r1bq1rk1/p3ppbp/np1P1np1/2p1B3/2P5/PP3BP1/7P/RNNQR1K1 b - - 0 19,a8b8 d6e7 d8e7 e5b8 e7e1 d1e1,1312,ab ge
9tnnL,4k1r1/pQ3p1p/3pp3/7P/4n3/1N6/PPP2P2/1K4qR w - - 3 25,h1g1 g8g1 b3c1 e4d2 b1a1 g1c1,1309,al en gr mt
FspUH,r4rk1/pppq2pp/3pp3/4p1Q1/4Pn1N/3P4/PPP2PPP/R4RK1 w - - 6 15,g2g3 f4h3 g1g2 h3g5,1377,ga
L7bZ7,4r2k/5p1p/p3bq2/1p1Q4/3P4/2P2pRP/PP3P2/R6K w - - 1 27,d5f3 f6f3 g3f3 e6d5 h1h2 d5f3,1394,al en fe
BpB7Y,8/1R6/1Pk3p1/7p/1r6/2K3P1/7P/8 b - - 7 44,b4b6 b7b6 c6b6 c3d4 b6c6 d4e5,1309,en ve
B3yEC,5r2/8/8/p5p1/2P2k1p/Pr5P/1P1R2K1/3N4 b - - 0 67,f8e8 d2f2 f4e5 f2e2 e5d4 e2e8,1318,en sp
8yotF,2k1r3/ppp3p1/3r4/7p/4P2q/4BPRb/PP2Q2P/R3K3 b Q - 3 22,h3d7 e3g5 h4g3 h2g3,1327,ge
BS72q,5rk1/p4p2/4r1p1/2Q4p/1P6/1qN5/R4PPP/3R2K1 w - - 2 39,d1b1 b3b1 c3b1 e6e1,1344,gr mt op
EWWGl,8/p1p5/1p3k1p/5rb1/3N4/2P5/Pr3P1P/R4RK1 b - - 1 27,f5e5 f2f4 g5f4 f1f4,1390,en ga
4APR3,r5k1/2p1Rp1p/1pP3p1/p2P4/8/1KPQ2P1/PP3q2/8 w - - 0 27,e7c7 a5a4 b3a3 f2c5 b2b4 a4b3,1392,ab en
FSmTU,6k1/3r1pp1/4p2p/8/R2P4/1n1KPP2/2N3PP/8 w - - 3 39,f3f4 b3c5 d3d2 c5a4,1344,en fe
MRunt,4k3/2R5/3pN1p1/4pp1p/2K4P/BP4q1/P7/8 b - - 1 41,g3h4 c4d5 h4h1 d5d6,1372,en ve
3TvMk,2R2k2/8/3N4/8/3n4/1p2r3/1P6/1K6 b - - 1 51,f8e7 c8e8 e7d7 e8e3,1380,en sp
M5ug0,rnb1k1nr/pp3ppp/2p1p3/3pP3/1q1P4/P1N5/1PP2PPP/R2QKBNR b KQkq - 0 7,b4b2 c3a4 b2a1 d1a1,1334,ge
2c25P,1r4k1/p3R1pp/5n2/3p1Q2/2q5/2P2P2/PP3P1P/6K1 b - - 6 30,b8b2 f5e6 g8h8 e7e8 f6e8 e6e8,1383,en gr mt op
EGcWl,7k/5Bp1/2p4p/pp2P3/7P/5KB1/PPq5/3R4 w - - 1 37,d1e1 c2f5 f3g2 f5f7,1330,en ga
I71Jp,8/4pk1p/6p1/8/p7/r2BR1P1/8/5K2 b - - 4 39,e7e6 d3g6 f7g6 e3a3,1388,ab en
FhFYD,5r2/p1p3pk/1b5P/8/1PRP4/P5Q1/3q3K/7R w - - 11 37,g3g2 f8f2 g2f2 d2f2,1362,en fe
3MJyD,4R3/pp4kr/1q6/3p1p2/5P2/2P3P1/PP3Q2/5nK1 w - - 2 34,g1f1 h7h1 f1g2 h1h2 g2h2 b6f2,1361,al en
BRhgR,r4r1k/pp4b1/3P2Q1/q6n/4P3/B4P2/5P2/5K1R b - - 0 24,a5b5 f1g2 h8g8 h1h5 b5h5 g6h5,1309,ve
1ZWCl,2r3r1/6pp/1R6/3p2P1/5p2/1RPk1b1P/P4B2/6K1 b - - 1 35,c8c3 b3c3 d3c3 b6b3 c3c4 b3f3,1375,al en sp
73UEp,2r1k2r/p3bpp1/1pq2n1p/2pp4/Q2P4/2N1P2P/PP3PP1/R1B2RK1 w k - 0 15,a4a7 c8a8 a7a8 c6a8,1371,ge
HH4t9,r3kr2/p3b1pp/1p2Q3/8/2Bqb3/8/PP3PPP/R1B1R1K1 w q - 0 17,e1e4 d4f2 g1h1 f2f1 c4f1 f8f1,1377,gr mt op
CzAhm,r3r2k/1p5p/p5p1/3Qp3/P2P4/2P2N1P/1P3KP1/RBq5 w - - 1 36,d4e5 c1b2 d5d2 b2a1,1370,ga
ELubf,r3k2r/1bq1bppp/p2B4/2n2p2/PQ6/3B4/1PP2PPP/1K1RR3 b kq - 0 19,c7d6 d3b5 e8f8 d1d6,1352,ab
5tY6y,r2q1rk1/1b3p2/pb2B2p/1p3NB1/3pp1Q1/2P4P/PP3PP1/R3R1K1 b - - 0 22,d8g5 f5h6 g8h7 g4g5,1380,fe
3dDNB,8/7p/3n4/pp1k1p2/3N1K1P/PP6/8/8 w - - 3 47,d4f5 d6f5 f4f5 d5d4,1305,en ve
IPmIx,8/6k1/6p1/4pp2/2B2b1p/7r/PR6/3R3K w - - 0 50,h1g2 h3h2 g2g1 h2b2,1329,en sp
8dU4F,2q4r/p3k1bp/3p1p2/2p1p3/1rQ1P3/1P1P3P/P1P3P1/R1B1K2R w KQ - 1 21,c4d5 b4d4 d5c4 d4c4,1323,ge
8LTLc,r5k1/1b2Q1pp/p3p3/1p6/3P4/4q3/PP2B1PP/5R1K b - - 2 22,e3e2 e7f7 g8h8 f7f8 a8f8 f1f8,1309,en ga gr mt op
Lb5P4,8/7R/2k2p2/3np1p1/5b2/1P3K1P/4N3/8 w - - 0 38,h7h6 g5g4 f3g4 f4h6,1390,ab en
KHEZD,r1bqr1k1/p1p2pp1/1pn4p/1B1p4/3b4/P1N1PN2/1PQ2PPP/R3K2R w KQ - 0 14,f3d4 c6d4 c2a4 d4b5,1333,fe
C1bYm,1r4k1/p2Q1pp1/7p/2qp4/8/6P1/PP2RPPK/8 b - - 3 25,c5b5 e2e8 b8e8 d7b5,1396,al en
GEm9j,8/5r2/2R2Pk1/4K3/3p3p/3P4/2P5/8 w - - 0 48,e5f4 f7f6 c6f6 g6f6 f4g4 f6e5 g4h4 e5f4,1301,en ve
Fg9On,B4r1k/p5pp/4p1p1/4P3/3P2Q1/8/4nq1P/2RR3K w - - 1 29,d1f1 f2f1 c1f1 f8f1 h1g2 f1g1 g2f3 g1g4,1325,sp
D9IDw,4nbk1/1p3p1p/2p3p1/pqP5/8/P3BB1P/1PQ2PP1/6K1 b - - 2 23,e8c7 f3e2 b5e2 c2e2,1397,en ge
2tdHJ,3b1r2/2pk2pp/Q2p4/3Np3/4P3/3P4/1PP1q1PP/R5K1 w - - 1 25,d5c3 e2f2 g1h1 f2f1 a1f1 f8f1,1371,en gr mt op
4natg,3rr2k/ppp5/6P1/7b/8/2PR1Pq1/PP3RP1/5K1Q b - - 2 30,d8d3 h1h5 h8g7 h5h7 g7f6 h7f7 f6g5 f7e8,1318,en ga
J8lHz,6k1/5pp1/8/7p/1pq5/7P/4RKP1/1rNQ4 b - - 7 41,b1c1 e2e8 g8h7 d1h5,1324,ab en mt
72MCQ,3rr1k1/ppp2ppp/8/8/2P4q/P1Q1P2P/1P4P1/R2K1B1R w - - 5 18,d1c2 h4f2 c2b3 e8e3 c3e3 f2e3,1370,fe
78phk,2k5/1bp2p2/ppNp1pr1/P2P1q1p/4rP2/3Q2P1/1P3K1P/2R4R w - - 0 27,a5b6 e4f4 g3f4 f5d3,1452,ab
Id2s8,4n2k/p6p/3p1p1q/1P1PpPr1/P3Br2/8/5Q1P/4R1RK w - - 9 38,f2a7 h6h2 h1h2 f4h4,1480,al mt op
K7qTX,1r5k/1r1nR1pp/p1pQ1pp1/2P5/3P2P1/5q1P/P4P2/R5K1 w - - 0 24,e7d7 b7b1 a1b1 b8b1 g1h2 f3f2,1444,en mt
I7L9p,8/kbp5/1p3Q2/p1P1B3/3P4/4q3/6P1/5RK1 w - - 1 45,g1h1 e3h3 h1g1 h3g2,1456,en fe mt
FHxXx,6k1/6p1/6Qp/1pqP4/8/4KP2/8/5R2 w - - 1 46,e3e4 c5c2 e4e3 c2g6,1496,en sp
1Rb5u,r7/5p1p/pRp1k1p1/P7/2nB4/P1p2P1P/2P3P1/6K1 w - - 0 26,b6c6 e6d5 c6c7 d5d4,1471,en ga ve
F1KQa,2rq1r1k/1p2b1p1/p3p1Qp/3pPp2/3P4/2P1BR1P/PP4P1/R5K1 w - - 2 23,g6e6 c8c6 e6f5 f8f5,1459,ge
HP3u0,5r1k/p2Q3p/1p4p1/3pb1B1/N2q4/1P6/P5PP/6RK w - - 2 28,d7a7 d4g1 h1g1 e5d4 g5e3 d4e3 g1h1 f8f1,1452,al gr mt op
Kl8Yu,4r1k1/p1R3P1/2b5/4P3/8/2r2NK1/7P/5R2 w - - 5 34,g3g4 c6f3 f1f3 c3c7,1461,ab en
E3ifF,r3k2N/pp4pp/2p5/3P4/Q2p4/5bnP/PP1P1qPK/RNB2B1R w q - 9 19,d5c6 g3f1 h1f1 f2g2,1417,fe mt
D9Opz,8/8/8/4k2P/7r/4K3/3R4/8 w - - 3 78,d2a2 h4h3 e3e2 h3h2 e2d3 h2a2,1433,en sp
L5qHC,r2qk3/1pp2ppr/p3p2p/4n3/3n1BPP/P1N2P2/1PP1Q3/R3K2R w KQq - 0 16,e2e5 d4f3 e1f2 f3e5,1474,ga
ATscf,3r4/p7/1p1P1kp1/5pN1/5r1P/5B2/1P1RK3/8 w - - 0 38,d6d7 f4h4 d2d6 f6g5,1419,en ge
9y5bK,5r1k/p1p2r1p/1p1p2pP/6P1/4q3/P1P5/1P1Q4/K4R1R w - - 2 34,f1f7 e4h1 a1a2 f8f7 d2d4 h8g8,1479,en ve
6w52f,5r2/6b1/R7/2p3kp/N5p1/1P4P1/P5PP/6K1 w - - 0 34,a4c5 g7d4 g1h1 f8f1,1485,en ga gr mt
8aFTI,r4rk1/2q1ppbp/b2p1np1/2nP4/2p1P3/2N2N1P/PPBB1PP1/R2Q1RK1 w - - 4 16,b2b3 c4b3 a2b3 a6f1 a1a8 f8a8,1497,ab
Fa43T,r3q2k/3n1R1p/p1pB2p1/1pP5/3b4/1Q4P1/PP3PBP/6K1 w - - 5 27,f7d7 e8e1 g2f1 e1f2 g1h1 f2f1,1430,al mt
0jrBz,2rqr1k1/pb1p1pp1/1p1Bp1n1/7R/8/2PB3Q/P4PP1/R5K1 b - - 3 20,c8c3 h5h8 g6h8 d3h7,1457,mt op
3h2Lx,1r3r2/4qpkp/5n1p/8/3Q4/2Pp2N1/PP2bPPP/R3R1K1 b - - 3 21,b8d8 g3f5 g7h8 f5e7 d8d4 c3d4,1454,fe ga
16QHA,2r1k1nr/pp1b1ppp/8/q7/4p3/P1P1P3/3Q1PPP/R1B1KB1R b KQk - 0 15,a5c3 d2c3 c8c3 c1b2 c3c2 b2g7,1415,sp
4NJVZ,r2qknnr/pp1b1p2/2p5/3pPPbp/3P2p1/3B2Q1/PP3NPP/RNB2RK1 w kq - 1 14,f5f6 h5h4 g3g4 d7g4,1456,ge
0yjL6,3r2k1/pbQ2ppp/1p2pq2/8/3r4/1P6/P3BPPP/R2R2K1 b - - 3 18,d4d7 d1d7 d8d7 c7d7 f6a1 e2f1,1435,ve
3n6yW,3r2k1/ppp2p1p/5pn1/8/4B3/2P1PQ2/Pq1r1PPP/R1R3K1 w - - 9 19,f3f6 b2c1 a1c1 d2d1 c1d1 d8d1,1405,gr mt op
B2OID,3qrr1k/1pp2ppp/p2pbb2/4P3/3P1B2/1PN3QP/P4PP1/3RR1K1 b - - 0 19,d6e5 d4e5 f6h4 d1d8 h4g3 d8e8,1438,ab
8deLk,5k2/p4p2/1p3q2/2np1PR1/4r3/4Q3/PP4P1/2R3K1 w - - 1 30,e3g3 f6d4 g3f2 d4f2 g1f2 c5d3,1410,al en
16XQs,4r1k1/1p1N1pr1/7p/2p5/5P1b/P6P/1PPR4/2K2Q1b w - - 6 34,d2e2 e8e2 f1e2 g7g1 c1d2 g1g2,1446,fe
EBULw,2r2qk1/R5p1/4b1Q1/1p3p2/1P5P/2p1P1P1/5PK1/8 b - - 5 37,f8f6 a7g7 f6g7 g6e6 g8h7 e6c8,1410,al en ga sp
MUDct,1r4k1/q2r1ppp/pp2p3/P7/1P1b4/5B2/2R2PPP/2R2QK1 b - - 1 27,d7d8 c2c7 a7c7 c1c7,1483,ge
Er2yU,8/8/7p/4Kpk1/8/6P1/5P2/8 w - - 2 49,f2f3 h6h5 f3f4 g5g4 e5f6 g4g3 f6f5 h5h4,1454,en ve
EtC39,7k/q4prp/p6Q/2pN4/1p2b3/2P1R2P/P5r1/RN3K2 b - - 1 33,e4d5 e3e8 g7g8 h6f6 g2g7 e8g8 h8g8 f6d8,1478,al fe gr mt
5L4Ve,7k/7p/p2p3R/1p1n4/8/8/P4r2/1K4R1 w - - 0 33,h6d6 d5c3 b1c1 c3e2 c1b2 e2g1,1497,ab en ga
8wEoL,2R1nk2/2Rn1ppp/p1N5/1q6/1p6/3pPP2/PP4PP/6K1 b - - 1 30,d3d2 c8e8 f8e8 c7c8,1490,al en mt op
Ba2G1,1r3rk1/1p3ppp/3b2q1/pNp5/P1Ppn3/1P4PP/5PB1/2RQ1RK1 b - - 2 21,d6e7 g2e4 g6e4 f1e1 e4c6 e1e7,1427,sp
2sA1h,r5k1/pp1bqppp/2pp4/4n3/4P3/P2B4/1PP3PP/R2Q1R1K w - - 0 23,d1h5 d7g4 h5g4 e5g4,1449,ge
CLIW3,8/3n1pk1/P1p3p1/2R4p/4b3/P6P/5KP1/8 b - - 0 39,d7c5 a6a7 c5d3 f2e3 e4g2 a7a8q,1479,en ve
IUbIW,2r1r1k1/Q4pbp/N5p1/1Np2b2/8/2Pq3P/PP3PPB/5RK1 w - - 2 22,b5d6 d3f1 g1f1 f5d3 f1g1 e8e1,1432,al gr mt op
9RmmW,r2qr1k1/1p3pbp/p5pn/P1pPnb2/6P1/N1N2B1P/1P3Q2/R1B1R1K1 w - - 0 24,g4f5 e5f3 f2f3 e8e1,1426,ab
GPy3G,r1b2rk1/ppp1qppp/8/8/1nBP4/2N5/PP3PPP/R2QK2R w KQ - 1 13,d1e2 b4c2 e1d2 e7e2 c3e2 c2a1,1468,fe
JqBb6,1r5k/2R1Nppp/1p6/p7/3P4/P3P2P/QP3nPK/3q4 w - - 2 33,a2f7 d1h1 h2g3 f2e4 g3f4 h1f1 f4e4 f1f7,1429,en sp
CQLp0,r4rk1/pp2bppp/1qn1pnb1/1N1p4/P2P1B2/1B3PN1/1PP3PP/R2Q1RK1 b - - 0 14,a7a6 f4c7 b6c7 b5c7,1451,ge
DuVcP,4r3/6kp/4bpp1/3p4/3R4/5BP1/Pr4P1/R5K1 w - - 0 34,f3d5 e6d5 d4d5 e8e2 g1h1 e2g2 d5d7 g7h6,1463,en ve
BtgVi,3r2k1/p4ppp/8/2N3q1/6b1/3N1Q2/P4PPP/2R3K1 w - - 6 28,f3g3 g5c1 d3c1 d8d1,1416,gr mt op
43Ndl,2kr1b1r/ppp1ppp1/2n2n2/3p1qNp/3P4/2P3P1/PP1NPP1P/R1BQR1K1 w - - 2 11,g5f7 f6g4 d2f3 f5f7,1429,ab
9ACzi,3r1rkq/p2n1p1p/1p3PpQ/3Bp3/4P3/2P3RR/P5PP/7K b - - 0 29,d7f6 g3g6 h7g6 h6h8,1429,fe mt
KARx7,1k6/5rr1/R5p1/P1p3K1/1pP1B2P/3P4/8/8 b - - 0 41,f7f1 a6a8 b8c7 a8a7 c7d6 a7g7,1461,en sp
E4KyW,r6r/1pp1kp2/3p1b2/p2P4/2P3n1/P3P1Nq/1P2QPR1/1RB2K2 w - - 5 33,e2f3 g4h2 f1e2 h2f3,1477,ga
0P4uZ,r1b1k2r/pp1nppbp/1qp2np1/3pN3/3P1B2/P1N1P3/1PP1BPPP/R2QK2R b KQkq - 0 8,b6b2 c3a4 b2a1 d1a1,1454,ge
4Hx7F,8/8/p1p1p2p/P2pP1k1/1P1P4/6KP/8/8 w - - 4 50,h3h4 g5f5 g3f3 h6h5 f3e3 f5g4,1436,en ve
Dz4j0,2r4k/1R4p1/p6p/4N3/3nP3/8/PP2nPPP/5BK1 w - - 1 28,f1e2 c8c1 e2f1 d4e2 g1h1 c1f1,1435,al en fe gr mt
BAfyx,5b1r/Q3pppp/b2p4/4PkN1/3P4/3q4/P2B1PPP/R3K2R w KQ - 3 17,e1c1 d3a3 c1b1 a6d3 b1a1 a3a7,1426,ab
IOlU1,1r3rk1/1bq2pB1/pp1p4/2pPn2R/2P5/8/PP1Qp3/K1NR4 b - - 0 22,e2d1q h5h8 g8g7 d2h6,1434,mt op
ItGPI,8/2q4k/1p3P1p/pQ4p1/6P1/1P5P/6K1/8 b - - 0 49,h7g6 b5f5 g6f7 f5h7 f7f6 h7c7,1411,en sp
KWo4Q,2r2rk1/1n3ppp/p1N1pq2/1pb5/4Np2/5Q2/PPP3PP/3R1R1K b - - 7 18,f6b2 e4c5 b7c5 c6e7 g8h8 e7c8,1499,ga
DZSxV,r4rk1/1p1nppb1/p1pp2pp/q7/2P1P2P/1PN1Q1PB/P4P1K/2R2R2 b - - 5 22,d7e5 f2f4 e5c4 b3c4,1456,ge
4HaTi,5r1k/2p3pp/8/3pP3/3P2Qq/P1PKP3/1r5P/R5R1 b - - 6 25,h4g4 g1g4 f8f2 a1d1,1445,en ve
ANxOs,2r3k1/4bppp/p3p3/3NP3/P7/1q1Q3P/2R2PP1/6K1 b - - 0 26,b3d3 c2c8 e7f8 d5e7 g8h8 c8f8,1400,al en fe gr mt
DaBNO,2k5/1R4p1/2p2p2/P1b1pP1q/2QpP3/8/P1P3PP/6K1 w - - 2 41,c4a6 d4d3 g1f1 h5d1,1453,ab en mt
95oDD,2kr1br1/2p2p2/2Q5/P4N1p/1P4n1/8/1B5P/R4q1K w - - 0 26,a1f1 g4f2 f1f2 d8d1 f2f1 d1f1,1465,mt op
G3pB5,7k/2Q5/5p1p/6p1/1P1K4/5NPb/5n2/3r4 w - - 4 42,d4c3 d1c1 c3d4 c1c7,1411,en sp
MCd3O,5rk1/p4p1p/1n2p1q1/3pP1N1/3r2PQ/7R/P4P1P/R5K1 w - - 0 26,g5h7 d4g4 h4g4 g6g4 h3g3 g4g3,1428,ga
7zLon,r2q1r2/1pp1n1pk/3pQ2p/p2P1p2/2P5/4B3/PP3PPP/R4RK1 w - - 2 18,f1e1 f8f6 e6f6 g7f6,1413,ge
7TLGB,6k1/2Qb1pp1/1P5p/P2p4/1q1Np3/3nP1P1/B4PP1/6K1 w - - 3 35,a2d5 b4e1 g1h2 d3f2 c7b8 g8h7,1484,al en ve
D5lzE,2r1k3/p1Bnpp2/Qp4p1/8/3P4/4PP1q/PP3K2/2R5 b - - 5 28,c8c7 a6c8 c7c8 c1c8,1481,en gr mt op
C8kNh,3r3r/1p4pp/p1n5/k2Npb2/P1B3n1/3P4/3K1PPP/RR6 b - - 3 24,g4f2 b1b5 a6b5 a4b5,1437,ab mt op
KwWNg,4r1k1/1bp2ppp/8/p1Q5/2B1qP2/8/PPP3PP/6RK w - - 4 24,c5c7 e4g2 g1g2 e8e1 c4f1 e1f1,1405,en fe mt op
MoJHb,8/8/p5k1/Bp3p2/5Kpp/P7/7P/8 b - - 1 52,g6f6 a5d8 f6e6 d8h4,1407,en sp
CduHp,5k2/p2r4/1p2bpp1/8/3n1B2/P5P1/1P3PBK/4R3 w - - 0 30,e1c1 d7h7 h2g1 d4e2 g1f1 e2c1,1449,en ga
6AitC,r3k2r/pp1b2pp/2n1pn2/3p4/2pP4/bPq1BN2/P1P1BPPP/1R1QR1K1 b kq - 5 13,e8g8 e3d2 f6e4 d2c3 e4c3 d1d2,1419,ge
EAT5r,3k4/pp4r1/1bp3P1/2p2b2/5N2/3P1PK1/PPP5/7R b - - 1 38,f5g6 f4e6 d8e8 e6g7 e8f7 g7h5,1477,en ga ve
AX8FO,3r2k1/r4ppp/5b2/1q6/N5Q1/1P1R1P2/P4P1P/3R2K1 b - - 0 27,d8d3 g4c8 f6d8 c8d8 d3d8 d1d8 b5e8 d8e8,1422,gr mt
FTHpO,2r5/1q1kn3/5p2/4p2p/1Pp1P1pP/2PpB1P1/5P2/R3Q1K1 b - - 9 41,b7e4 a1a7 d7e6 a7e7 e6e7 e3c5 c8c5 e1e4,1411,ab al en op
9S8oC,r4k2/1ppb2b1/3p2Q1/p2P4/2Pq4/3B3P/P4P2/2BKR3 w - - 6 32,g6e4 d7a4 d1e2 a8e8,1459,fe
INnO5,6R1/2r3K1/8/6k1/8/8/8/8 w - - 31 71,g7f8 g5f6 f8e8 c7c8 e8d7 c8g8,1416,en sp ve
2WPMe,2kr1b1r/pp3p1p/4p1p1/2p5/2R5/2P2P2/PP1P1P1P/R1B3K1 w - - 0 15,d2d4 b7b5 c4c5 f8c5,1475,en ge
D6OIA,4r1k1/5p1p/Q4bp1/1p1p4/3P4/4B3/PPq2PPP/3R2K1 w - - 0 26,d1c1 c2c1 e3c1 e8e1,1416,en gr mt op
H5Rxx,7r/8/2q3k1/p4p2/4p3/4Q1P1/1P3PK1/3R4 w - - 5 39,e3f4 e4e3 f4f3 h8h2 g2h2 c6f3,1450,ab al en fe
Kbkbz,8/8/2Qbk3/2p1p2P/4P1P1/8/1P3P1K/3q4 b - - 7 41,d1g4 c6c8 e6f7 c8g4,1482,en sp
EHtVP,r5k1/2R3b1/p2pq1p1/4p2p/1P2P2P/p7/P1P1BQP1/2K5 b - - 0 27,e6a2 e2c4 a2c4 c7c4,1436,en ga
85xyD,r2q2r1/3b1k2/4pp1Q/1p1p4/1P3P1P/P5P1/3N4/R4RK1 w - - 4 24,g1h2 g8h8 h6h8 d8h8,1418,ge
F6PKK,8/pp5k/2p1R1p1/2P3p1/P2Q4/1P5P/5rPK/5q2 w - - 1 38,d4d7 h7h6 e6g6 h6g6,1428,en ve
3xnMI,3r2k1/1pp2ppp/8/1q6/5Q2/P3P3/3r1PPP/RR4K1 w - - 0 24,f4c7 b5b1 a1b1 d2d1 b1d1 d8d1,1442,en gr mt op
GiksD,r3r3/1pqnkppp/p1p1p1b1/2Pp4/PP1Pn3/3BPN2/3NQPPP/1R3RK1 w - - 1 16,b1b2 e4c3 e2e1 g6d3,1498,ab
8zxCS,r3r1k1/p1p3pp/1pN5/3p2q1/1Q1P4/2P2P1b/P5PP/R3R1K1 w - - 5 19,e1e8 a8e8 b4b2 g5e3,1416,fe
ByBKW,5rk1/pp4p1/5p1p/8/bP1q4/P1n4P/1R3PP1/2Q1R1K1 b - - 0 28,c3d5 b2d2 d4c3 d2d5 c3c1 e1c1,1463,sp
LL39b,8/8/p5kp/Pp2qrp1/8/3QN3/6P1/6K1 b - - 3 42,g6f6 e3g4 f6e7 g4e5,1474,en ga
M8Fvg,r1bq1rk1/ppp1bppp/3p4/4n2n/2P5/2N1P1P1/PP1P1PBP/R1BQ1RK1 w - - 0 9,d1h5 c8g4 h5g4 e5g4,1400,ge
AgYcy,4r2k/p5p1/7p/8/4q2P/1P6/P5PK/3R1Q2 w - - 3 42,d1d7 e4h4 h2g1 e8e1 d7d8 h8h7,1472,en fe ve
Cmguk,1r6/2R2kpp/3Q4/1q6/4p3/7P/6P1/7K b - - 3 37,f7g8 d6e6 g8h8 c7c8 b8c8 e6c8 b5e8 c8e8,1433,en gr mt
DNLCM,Qbk1r3/Bp1r2pp/2n5/3N4/2P5/6Pq/PP3P1P/3R2K1 b - - 5 24,h3g4 d5b6 c8c7 d1d7 g4d7 b6d7,1473,ab ga
ARlcB,4rrk1/1pR3pp/3p4/pP1P4/4b3/6QP/P2q2PK/6R1 b - - 4 29,d2f4 c7g7 g8h8 g7g8 f8g8 g3f4,1494,al
I1paC,2r2rk1/p2pq3/1p2p2R/n3Bp2/2PP2p1/2P1P3/P3QP2/2KR4 b - - 0 23,a5c4 h6h8 g8f7 h8h7 f7e8 h7e7,1408,sp
54OTV,Q2r3r/p1pk4/3pq2p/2p2pp1/4n3/6BP/PPP2PP1/R3R1K1 w - - 3 20,a8a7 d8a8 a7b7 h8b8 b7b8 a8b8,1440,ge
ARl9a,8/3kP1p1/p4b1p/1p6/3B4/1P1K3P/P7/8 w - - 1 41,d4f6 g7f6 d3e4 d7e7 e4f5 e7f7,1452,en ve
CA1J9,rnb2k1r/pp1p1ppp/5b2/8/2q2P2/2B5/PP4PP/RN1QR1K1 b - - 0 13,f6c3 d1d6 f8g8 e1e8,1411,gr mt
KDkhP,r2q1bk1/pp3ppp/2p2n2/2PprN2/1P1N2Q1/P3P3/5PPP/R4RK1 b - - 7 21,d8d7 f5h6 g8h8 g4d7 f6d7 h6f7,1417,ab fe
Dxfr3,5rk1/pR6/2p3pp/7n/3b4/3P3P/P1PQ2PB/5qNK w - - 3 26,d2h6 h5g3 h2g3 f1g1,1439,al mt
InuaH,3q1b1r/p3kp1p/2r1p1p1/4Q3/3P4/8/PP1B1P1P/R3K1R1 b Q - 1 21,h8g8 d2g5 e7d7 g5d8,1441,sp
D6TeD,6k1/r4pp1/3Q3p/3Pp3/p3P3/4q2P/6P1/R6K b - - 0 34,e3e4 d6b8 g8h7 b8a7,1416,en ga
0xb9m,rnQ2b1r/p1p1kppp/2q5/8/8/4B3/PPP2PPP/RN2K2R w KQ - 3 13,e1g1 b8d7 c8a8 c6a8,1436,ge
8qfMe,8/4R2p/3p2k1/6p1/6P1/3r3P/5PK1/8 w - - 2 33,e7e3 d3e3 f2e3 g6f6 g2f3 f6e5,1401,en ve
E9cFz,2r3k1/ppr4p/5Q2/2q5/3p4/1P6/PP3PPP/1K1R3R w - - 1 27,f6d4 c5c2 b1a1 c2c1 d1c1 c7c1 h1c1 c8c1,1497,en gr mt op
F6NAO,3R2k1/5pb1/1p2p2p/4P1p1/6Q1/7P/1p3PPK/2q5 b - - 1 37,g8h7 g4e4 f7f5 e5f6,1406,ab en mt
GpAjb,8/2k2qr1/pp2pnpR/2pP1p2/5P1Q/2NP1PP1/PPK5/8 b - - 0 27,e6d5 h4f6 f7f6 c3d5 c7d6 d5f6,1423,al en ga op
2NNuw,r3k3/8/b2bp1p1/3p1p2/P1p5/1P4q1/NBQPPRBr/R5K1 w q - 0 23,c2c3 h2h1 g1h1 g3h2,1411,al fe mt op
Cvi2L,8/8/1Q6/2K5/2p5/2P5/1k6/q7 b - - 1 51,b2c3 b6f6 c3d3 f6a1,1440,en sp
7ju17,r3k2r/1p1bbppp/p1n1p3/q2pP3/N4P2/5B2/PP1B2PP/1R1Q1R1K b kq - 4 15,a5b5 f3e2 c6d4 e2b5,1425,ge
L59mo,8/8/8/8/4k3/6p1/2N2p2/5K2 w - - 0 59,f1g2 e4d3 c2b4 d3e2 g2g3 f2f1q,1443,en ve
5iH9H,r3k2r/1p2ppb1/p5p1/3qP2p/P7/3B3P/1PPQ1P2/2KR2R1 b kq - 0 18,d5a2 d3b5 a6b5 d2d7 e8f8 d7d8 a8d8 d1d8,1467,gr mt op
KfaqK,6k1/1b1r4/p3p3/4n3/2P5/PQN1P1P1/1P3P1P/6K1 w - - 3 34,c3a4 e5f3 g1g2 f3d2 b3b7 d7b7,1460,ab en
4xEqN,3k4/p6p/1q1P4/8/8/P1R4B/2K4P/8 b - - 8 43,b6d6 c3d3 d8c7 d3d6,1414,en fe
CvH3D,8/8/6p1/5kp1/3Q4/6PP/4K3/7q b - - 6 44,h1h3 d4d7 f5f6 d7h3,1498,en sp
4wK8f,r1b3k1/4q1b1/6Q1/p2p4/3PpR1P/1N6/Ppp2P2/1K5R w - - 0 32,b1c2 e7c7 c2b2 c7f4,1452,ga
3uFgT,2r3k1/1p3r1p/p2p1npb/q2Pp3/P7/1Q3P2/1P2BBPP/R2R2K1 b - - 5 21,g8g7 f2b6 a5b6 b3b6,1443,ge
1IYCd,2r1r1k1/2p2pbp/1p3np1/pPnP2P1/5Pq1/P1N2QN1/1BP4P/3R1R1K w - - 1 24,h2h3 g4h3 h1g1 f6g4,1419,ve
B9mKv,2kr4/ppp1Npp1/2n5/2K5/4qP2/6p1/PPPQ4/3R4 b - - 1 30,c8b8 d2d8 c6d8 d1d8,1451,en gr mt
Eu5Ee,r3r1k1/1ppR2pp/1bp5/4qp2/1p2N3/1Q6/P4PPP/4R1K1 b - - 1 19,e5e6 e4f6 g8h8 e1e6,1451,ab fe
9Qq6k,8/1p3P2/2kN4/2P5/2KB1r2/8/p7/8 w - - 0 58,c4d3 f4d4 d3d4 a2a1q,1426,al en
2FUc5,8/5q2/2pB2p1/1pP4n/1k1p1p2/8/3Q4/6K1 b - - 1 56,b4c4 d2a2 c4b4 a2f7,1413,en sp
LBOfT,r5k1/ppp3bp/3p2q1/3PnR2/2P3P1/2N4P/PP1Q4/4R1K1 w - - 3 25,b2b3 g6f5 g4f5 e5f3 g1f2 f3d2,1480,ga op
7KDnI,r4rk1/p4pp1/1p2p1p1/2pn3q/3PB3/2P3Q1/PP3P2/R3K1R1 b Q - 1 24,f8d8 g1h1 h5h1 e4h1,1433,ge
7ajmu,8/5p2/8/1p5p/4k1pP/1P4P1/P1r2RK1/8 b - - 4 44,e4d3 f2c2 d3c2 a2a4 b5b4 a4a5,1435,en ve
8Zpli,r4bk1/1pn3pp/p2p4/q2Np3/P1P1P3/5Q1P/2B3P1/5R1K b - - 2 22,c7d5 f3f7 g8h8 f7f8 a8f8 f1f8,1443,al gr mt
6YamH,2r2rk1/5Npp/p3Q1n1/8/1qp5/1P4R1/n4PPP/3R2K1 b - - 0 25,c8e8 f7h6 g8h8 e6g8 f8g8 h6f7,1479,ab mt op
LWjpJ,8/1pr1kpp1/1p5p/3BP3/1b3P2/1P4P1/P2R3P/6K1 w - - 1 24,d2d4 b4c5 g1g2 c5d4,1442,en fe
DKP4B,8/5pk1/6p1/2R4p/6q1/1P1Q4/4K3/8 w - - 1 61,e2e3 g4g1 e3f3 g1c5,1480,en sp
0Gej3,r2qkb1r/pp1n1ppp/2p2n2/5p2/3P4/3B1N2/PPP2PPP/R1BQK2R w KQkq - 4 9,d3f5 d8a5 c1d2 a5f5,1417,ga
6xbHK,4r1k1/pp1n1rp1/2p1pn2/q5p1/2PP2P1/1R4BP/PPQ2P1K/3R4 b - - 5 25,a5a2 b3a3 a2a3 b2a3,1468,ge
9FpG7,2K5/R3Pk2/8/p6p/1p6/8/P2r3P/8 b - - 3 46,d2h2 c8d8 h2d2 a7d7 d2d7 d8d7,1452,en ve
6omhZ,2rr2k1/1bq1bpp1/p2pp1n1/1p1N3Q/3NPP2/P6R/2PB2B1/3n2K1 b - - 3 24,e6d5 h5h7 g8f8 h7h8 g6h8 h3h8,1484,gr mt op
4ZHeH,4Q3/5p1k/2B3pp/4b3/5n2/2B4P/1P3PP1/1q4K1 w - - 3 34,g1h2 f4e2 g2g3 b1g1,1400,ab en mt
C3CPX,4rr1k/p5pp/1p3q2/3p4/8/1QP5/PP2RPPP/3R2K1 w - - 3 22,d1e1 f6f2 e2f2 e8e1 f2f1 e1f1,1415,al en mt op
Mq70H,r4rk1/ppp2ppp/2pq1n2/2b5/2B1P3/2N4b/PPPP1PP1/R1BQ1RK1 w - - 0 9,g2h3 d6g3 g1h1 g3h3,1408,fe
AFca8,2rr3k/7p/3P2p1/Q1p1qp2/P3p3/4P3/4BPPP/3R2K1 b - - 0 30,d8d6 d1d6 e5d6 a5c3 h8g8 e2c4 g8f8 c3h8 f8e7 h8c8,1444,en sp
70FwS,1r5k/5Rpp/pp1p4/2pP1N2/2P1nq2/3Q3P/PP4P1/7K w - - 5 27,f5d6 e4f2 h1g1 f2d3 f7f4 d3f4,1435,en ga
9TW84,r4rk1/1p3pb1/p3p1p1/q2pPn2/5P1p/3R3P/PP2QBP1/2RN2K1 b - - 1 21,a5a2 d3a3 a2a3 b2a3,1479,ge
2aKMQ,r3r3/pp2k3/1qp1b2p/7P/5R2/P2Q4/1P6/2K4R b - - 0 28,e8f8 d3h7 f8f7 f4f7 e6f7 h1e1 e7d6 h7f7 b6c5 c1b1,1435,al fe ve
3DZ8H,3r3k/6pp/1Q3b2/p2P4/8/P4R1P/1Pq2PP1/6K1 b - - 1 33,c2b2 b6d8 f6d8 f3f8,1448,en gr mt op
4Ljez,r3kb1r/pp3ppp/2p5/3p1p2/3PnB2/2P1P1Pq/PPQ1BP1P/2KR3R b kq - 2 13,e4f2 e2f1 h3g4 c2f2,1456,ab
0pxjF,2RQ4/5pkp/4p1p1/4q3/4p3/P5PP/5P1K/1r6 b - - 0 37,e4e3 d8h8 g7h6 h8e5,1475,en sp
3nqD6,8/3Q2pk/1p3p1p/2b5/5P1P/3p2PK/4r3/8 b - - 15 50,d3d2 d7d3 f6f5 d3e2,1496,en ga
2WWkP,r2qkbnr/pp3ppp/2p1b3/3p4/3Bp3/1P2P3/P1PPBPPP/RN1QK2R b KQkq - 1 8,f8d6 d4g7 d8g5 g7h8 g5g2 h1f1,1406,ge ve
GsRtC,r5k1/1b3p1p/2p1pqp1/1pP5/1P5R/r5Q1/R1B2PPP/6K1 w - - 0 31,a2a3 f6a1 a3a1 a8a1 c2b1 a1b1,1486,gr mt op
B8AgN,5rk1/1p2RNpp/p2P1n2/8/8/1P4PP/P4K2/8 w - - 9 39,f7e5 f6d5 f2e2 d5e7,1488,ab en
L2KnW,r2b1k1r/pnpq2p1/1p1p2Q1/5N1n/1PP2BP1/2N5/P6P/2KRR3 b - - 0 22,h5f4 e1e8 d7e8 g6g7,1438,al mt op
JR8ys,r3kb1r/1p3ppp/1q1pbn2/4p3/2PnP3/2N2P2/PP1N2PP/R1BQKB1R w KQkq - 3 12,d2b3 d4b3 d1b3 b6b3 a2b3 a8a1,1478,fe
FpFlI,2r1r1k1/1p3ppp/p7/2q2P2/3RnN2/1P2Q3/P5PP/4R1K1 w - - 3 25,d4e4 e8e4 e3c5 e4e1,1416,fe sp
2oca8,5r1k/pp4qp/2b1Qp2/3n4/3P4/P2BP3/5PPP/R4RK1 w - - 1 22,e3e4 d5f4 g2g3 f4e6,1443,ga
KcHAA,rnb2rk1/pp2ppbp/1q3np1/3p4/3P1B2/P1N1PN1P/1P3PP1/R2QKB1R b KQ - 0 9,b6b2 c3a4 b2a1 d1a1,1459,ge
A11bz,8/8/8/7p/2K3kP/8/8/8 w - - 2 44,c4d4 g4h4 d4e3 h4g3 e3e2 g3g2,1436,en ve
5AtPG,5rk1/p1p2qpp/2Q5/6b1/3Pp3/4P3/PP4PP/R1B3K1 w - - 3 22,c1d2 f7f2 g1h1 f2f1 a1f1 f8f1,1443,en ga gr mt op
MBiql,4r2k/5Qp1/3q2Pp/p2pr3/1p6/1P6/P1P5/1K1R3R b - - 11 36,d6e7 h1h6 g7h6 g6g7 h8h7 g7g8q,1415,ab en mt op
Ay8GB,2bq1rk1/1p1p1pbp/4p1p1/8/1RPnP3/2NP2P1/5PBP/r1BQ1RK1 w - - 1 15,c3b5 a1c1 d1c1 d4e2 g1h1 e2c1,1449,al ga op
DzJTz,8/5pk1/3R4/3Pp1p1/P3PqPp/r4P2/4KQ1P/4B3 w - - 3 33,a4a5 a3a2 e2d3 a2f2 e1f2 f4f3,1441,en sp
MJCnk,1k1r3r/ppp1bBpp/2np1n2/8/3PPB2/2P4P/PP1Nq3/R2Q2KR b - - 4 15,e2d3 f7c4 d3c4 d2c4,1415,ge
6NXas,3k4/5r1p/2P3p1/3pB3/pP6/3nP3/P5PP/2R3K1 w - - 0 32,c6c7 d8c8 c1d1 d3e5,1439,en ve
0jHnZ,4r1k1/1Q3ppp/5q2/1P6/8/5B2/5bPP/5RK1 w - - 0 26,f1f2 e8e1 f2f1 f6d4 g1h1 e1f1,1464,al en gr mt
Lkrng,3r1br1/pp1nk1p1/3R2Qp/2p1P3/2P2P2/P6P/1p4P1/qR4K1 b - - 4 23,d7f6 e5f6 e7d6 f6f7 d6c7 f7g8q,1494,ab op
3bEd6,6r1/ppp2k2/3p4/2b1p2r/4P2P/3P1NP1/PPP2P2/R4RK1 w - - 1 25,a2a3 g8g3 g1h2 g3f3,1448,en fe
Gv17A,2r1k3/r3b3/4R3/1p2P2P/6R1/6P1/1K3P2/8 b - - 0 34,e8d7 e6e7 d7e7 g4g7 e7e6 g7a7,1456,al en op sp
7ORLv,r1b2rk1/ppp2pp1/6n1/3Pp1Bp/2Q1P3/P4PP1/1P2NKBq/R7 b - - 3 18,h5h4 a1h1 h2h1 g2h1,1404,ge
C0lbT,r5k1/pb4pp/1p1p4/7q/1P2n3/P4P2/3Q2P1/R2K1BR1 w - - 0 22,f1c4 d6d5 d2d4 d5c4,1499,fe ve
Ktals,2r4k/q1r1b1pp/4Q3/4P3/1pp5/1P5P/PNR2PP1/6K1 b - - 0 30,c4b3 e6c8 c7c8 c2c8 e7d8 c8d8,1470,gr mt
A5XDK,3r4/1pk5/1pq1b3/r2nP3/2B1Q3/3R2P1/PPP4P/1K1R4 w - - 3 25,a2a3 d5c3 b2c3 c6e4,1444,ab
IzIfs,r4rk1/1R3R2/p3p3/4Pp1Q/7p/7P/P2q1KP1/8 w - - 7 33,f2f3 d2d1 f3f2 d1h5 f7g7 g8h8 g7h7 h5h7,1431,en sp
3GC4b,1k1r3r/pbp1qp2/1pn1p3/5p1p/3N4/2PP1QP1/PP3PBP/R4RK1 b - - 1 16,c6a5 f3b7 a5b7 d4c6 b8a8 c6e7,1422,ga op
6k7Kg,r2q1rk1/1Qp1b1pp/p1n1pn2/4p3/P3p3/2PP1N2/1P1N1PPP/R1B2RK1 w - - 0 12,d3e4 c6a5 b7a8 d8a8,1435,ge
DkldV,rnb1k2r/1p1p1ppp/pq2pn2/2b5/2PNP3/2N1B3/PP1Q1PPP/R3KB1R b KQkq - 6 8,f6e4 c3e4 c5b4 e4c3,1489,ve
GdCLv,1r4k1/5ppp/pr2b3/2p1Q3/2P1N3/1P3B2/1R3KPP/q7 b - - 3 29,b6b3 e5b8 b3b8 b2b8 e6c8 b8c8,1465,gr mt
1vD6s,r1bqkb1r/pppp1ppp/8/3nN3/4n3/8/PPPBQPPP/RN2KB1R b KQkq - 1 7,e4d2 e5c6 f8e7 c6d8,1406,ab fe
Gdejw,8/8/4b3/1B4k1/2p1P3/3n1pKP/8/3N4 b - - 3 50,d3f4 h3h4 g5h5 g3f4,1454,al en
Bnssq,5r2/6p1/R4pk1/1p5r/8/3P4/PPP2PP1/R5K1 w - - 1 37,a6e6 f8h8 g2g4 h5h1 g1g2 h1a1,1499,en sp
7IEet,8/7R/1k4p1/2bP1p2/5P2/4PB2/1r6/5K2 w - - 1 47,e3e4 b2f2 f1e1 f2f3 e4f5 g6f5,1408,en ga
5j0br,6k1/B7/p1p4p/3p1pp1/2b5/8/PPP2rPP/2K3R1 b - - 3 26,f2e2 b2b3 c4b5 a2a4 b5a4 b3a4,1467,en ge
E9Q1l,8/2p2p2/1p2k2p/1P4p1/2K1PPP1/6P1/8/8 b - - 0 43,e6d6 e4e5 d6e6 c4d4,1498,en ve
5a0L0,3r2k1/3r1ppp/1pq1p3/p1pn4/7Q/1PP3P1/P4P1P/3RR1K1 b - - 5 32,d5c3 h4d8 d7d8 d1d8 c6e8 d8e8,1425,gr mt
IVMXG,5r2/3QN1k1/1q4p1/3p2P1/4pn2/1P6/2P2P2/1K6 b - - 9 37,b6e6 e7f5 g7h8 d7g7,1499,ab en mt
Cw7Yz,4r1k1/pp3ppp/2p5/3p3n/3P4/2P2Pq1/PPBB4/R4QK1 w - - 6 22,f1g2 g3g2 g1g2 e8e2 g2g1 e2d2,1423,al ga
CTWXM,r1b2rk1/pp3ppp/2q2p2/3Q4/1bB5/1PN1P3/P1P2P1P/2KR2R1 b - - 0 14,b4c3 d5f7 f8f7 d1d8 c6e8 d8e8,1459,fe mt op
LASdL,7r/p2k1p2/3b1ppq/2pP4/8/1P3QP1/P4P2/R3R1K1 w - - 2 26,e1e4 h6h2 g1f1 h2h1 f3h1 h8h1 f1g2 h1a1,1450,en sp
LSVFZ,4brk1/ppp3p1/7p/q4p2/1b1n4/2NP1QN1/PPPB2PP/5R1K w - - 2 21,f3b7 e8c6 b7c6 d4c6,1407,ge
1sODS,8/8/r5p1/1k4K1/3p4/3P4/2P2R2/8 w - - 0 60,f2f6 a6f6 g5f6 b5b4,1437,en ve
AEFqG,2r3k1/2Q2ppp/p4q2/K2b4/8/2P2nP1/P7/R3R3 b - - 9 28,d5e6 c7c8 e6c8 e1e8,1420,gr mt op
4deIk,3r2r1/p5pk/3q1pRp/1p1PpP2/2p3QP/P7/1PP2P1K/6R1 b - - 5 34,d8d7 g6h6 g7h6 g4g8,1479,ab en mt
8HCPr,r1b1k2r/ppp2p2/2np3p/4p3/2B1N2q/3P4/PPP2PPP/R2QK2R b KQkq - 1 11,c8g4 d1g4 h4g4 e4f6 e8e7 f6g4,1495,al ga op
HAGJC,2kr2nr/ppp1q1pp/2n2p2/8/4Pb2/2N2B2/PPPB1PPP/R2QK2R w KQ - 1 11,c3d5 d8d5 d2f4 d5d1,1428,fe
ITtk6,r4k2/5pb1/p3p3/1p2P3/2p3R1/4B3/PPP2KP1/8 b - - 3 30,g7e5 e3c5 f8e8 g4g8 e8d7 g8a8,1434,en sp
Hq0pO,1rb2k1r/p1p1qpp1/1pQ1p1n1/1P2P3/2P4p/5N1P/PN1P1PP1/R4RK1 w - - 4 20,d2d4 c8b7 c6b7 b8b7,1443,ge
81GVC,r1b5/pp4pk/5q1p/3Q4/4p3/1PR3PP/P1B2r2/3R3K w - - 1 31,d5e4 c8f5 e4f5 f2f5,1434,ve
EKMMu,4Rrk1/5ppp/8/2p2b2/1qN2B2/1p6/P4PPP/4R1K1 b - - 1 22,b3a2 e8f8 g8f8 f4d6 f8g8 e1e8,1408,al gr mt
HsCY6,3r1rk1/pp3qpp/8/3p4/3P4/1QN3PP/PP3nK1/4RR2 w - - 0 24,e1e2 f7f3 g2h2 f2g4 h3g4 f3f1,1499,ab
EaaW7,3r2k1/5ppp/ppp5/5P2/2p2nPP/2P2P2/PKP2B2/7R w - - 0 23,f2b6 d8b8 b2c1 b8b6,1400,en fe
GWTeU,8/pp3pB1/2p1k2p/3r4/6P1/1P3R1P/1Pb1K3/8 w - - 0 27,g7h6 c2d1 e2f2 d1f3,1451,en sp
2NdvG,5r1k/pp1np1bp/3q2p1/3p2Nn/3p4/1P4PB/PBP4P/3R1RK1 b - - 1 26,h5g3 f1f8 d7f8 g5f7 h8g8 f7d6,1477,ga
LBQtW,r3k2r/1p1bbpp1/p3p3/4p3/P3P2p/1P4QP/B1P3P1/RN2RKBq w kq - 0 22,g3e5 e7f6 e5h2 h1h2 g1h2 f6a1,1451,ge
AfSSF,8/6p1/2P3p1/R3b1k1/1pB5/1P4pP/5r2/6K1 b - - 1 44,g5f6 a5e5 f6e5 c6c7 f2f8 c4a6,1449,en op ve
0RHWa,5rk1/pb5p/1p6/1QppN3/4nr1q/2P5/PP2B1PP/R4RK1 w - - 0 27,b5d7 f4f1 e2f1 h4f2 g1h1 f2f1 a1f1 f8f1,1487,al gr mt
I15cI,2kr2nr/p1p2pBp/1p1b4/8/6P1/PbN4P/1P1KPP2/R4B1R w - - 1 15,g7h8 d6f4 d2e1 f4d2,1401,ab mt
GMffl,4rQ1k/pp6/1np1N1pb/4q1p1/2P2p2/1P5P/P5PK/1RB2R2 b - - 0 27,e8f8 c1b2 e5b2 b1b2,1432,fe
Ct9XV,3r2k1/pp4p1/7p/2q5/3p4/1Q5P/PP1R2P1/6K1 b - - 1 31,c5d5 d2d4 d5b3 d4d8 g8f7 a2b3,1419,en fe op sp
FJQ8s,8/1R5p/5p1k/3B4/P3P1p1/2b3P1/4r2P/6K1 w - - 6 42,b7a7 c3d4 g1f1 e2f2 f1e1 d4a7,1428,en ga
CLcBW,2br3k/p3nQpp/4pNn1/1q1pP1P1/2pP1B2/2P3P1/Pr3PB1/R3R1K1 w - - 1 23,g2h3 d8f8 f7f8 g6f8,1497,ge
IXF0Z,8/p3B3/2k5/P7/1PP2N2/2K4p/8/7r w - - 0 48,b4b5 c6d7 f4h3 h1h3 c3b4 d7e7,1450,en ve
KZ8hq,4r1k1/pp1n2pp/8/2pN1b2/5P2/1P2B1Q1/P1q2PPP/3R2K1 w - - 0 28,d1c1 c2c1 e3c1 e8e1,1481,gr mt op
AbKz3,8/2p5/2Rp2k1/2b1p3/1N2Pp2/5P1P/2R3P1/3r3K w - - 10 53,h1h2 c5g1 h2h1 g1f2 h1h2 f2g3,1440,ab en mt
JWciE,8/2kb3r/pp1R2n1/6P1/4Np2/P1p5/2P2KB1/8 b - - 1 36,g6e7 d6d7 c7d7 e4f6 d7e6 f6h7,1475,al en ga op
612u2,1R3nk1/6p1/1Pq4p/4PP2/8/3pP3/5Q2/5K2 w - - 0 53,f2d2 c6h1 f1f2 h1h2 f2f3 h2d2,1496,en sp
DMjJC,r4rk1/1Qp1bppp/p1Npbq2/8/6nP/2N1P3/PPP2P2/2KR3R b - - 2 15,f8b8 c6b8 a8b8 b7b8,1419,ge
CyBC6,3r4/1p6/1p2k1p1/4P2p/PP2K2P/3pRP2/8/8 w - - 2 41,e3d3 d8d3 e4d3 e6e5 d3e3 e5f5,1476,en ve
3L8XM,1Rr3k1/5ppp/1K1Q4/3P4/1Pq1PP2/8/3r4/8 b - - 9 35,d2a2 d6d8 c8d8 b8d8,1432,en gr mt op
5fgFT,2Q5/R5pk/4p1rp/8/1P3pq1/4Bn2/5PPP/6RK w - - 1 26,h2h3 g4h3 g2h3 g6g1,1406,ab mt op
C11NL,r6r/p3R2p/1kp3p1/1pq2bQ1/2P5/P2P4/6PP/4R2K b - - 0 29,f5d3 e7b7 b6b7 g5c5,1422,al
CKkcH,r5k1/pp5p/2p1b3/3pP1q1/4p3/1PQ1P3/P2K1RP1/R7 w - - 2 38,a1f1 d5d4 c3d4 a8d8 f2f8 d8f8 f1f8 g8f8,1492,en fe
1WzXQ,1k6/1pp2pQp/p7/1n4P1/4BP2/2P1P3/1q1K2P1/8 w - - 3 30,d2d3 b2b1 d3d2 b1e4 g7f8 b8a7,1477,al en sp
KcyLs,r3k1r1/pb2bp1p/1pn1p3/1N2B3/8/5N2/P4PPP/2R2RK1 b q - 3 17,e7d8 b5d6 e8f8 d6b7 c6e5 f3e5,1420,ga
KczAm,4rrk1/pp3pp1/1q1p1n2/3Pp3/4P3/1p1P1RQP/P1P3P1/RN5K w - - 0 18,c2b3 b6d4 f3f6 d4a1,1463,fe ge
Ch4tW,r3r1k1/ppp3pp/2nqN3/8/3P2n1/1QP5/P4PPP/R1B2RK1 w - - 0 16,e6c7 g8h8 g2g3 d6c7,1476,ve
J3nK6,5rk1/1p3ppp/p1p2q2/1r1bN3/8/Q6P/PP2RPP1/2R3K1 b - - 4 22,f6g5 a3f8 g8f8 e5d7 f8g8 e2e8,1494,al gr mt op
EXTnx,4k3/1p2q3/2pB2pQ/1p6/8/8/1PP2P1P/r2b2K1 w - - 0 25,d6e7 d1f3 h6c1 a1c1,1432,ab en mt
GHAYH,8/R4k2/5P2/4P1K1/2p3P1/2P2r2/1P6/3q4 b - - 1 46,f7e6 a7e7 e6d5 e7d7 d5c6 d7d1,1469,en sp
DduCQ,r1bqk2r/pp3ppp/4pn1n/2bp4/1P5P/P2BP3/2P2PQ1/RNB1K1NR b KQkq - 0 10,c5b6 g2g7 h8g8 g7h6,1478,ga
4z1Ng,2k5/pp4pp/2p5/4p3/2PbP1N1/P7/1PK3PP/8 w - - 1 26,b2b3 h7h5 g4f2 d4f2,1429,en ge
5e4Rb,r1bqk2r/ppp2pp1/2p5/2b4p/4P1n1/3P4/PPPNBPPP/R1BQ1RK1 b kq - 1 8,c5f2 f1f2 g4e3 d1e1,1432,ve
LOnsn,4r1k1/ppp2ppp/1q6/8/5Q2/3rB3/PP4PP/4RRK1 b - - 9 26,d3e3 f4f7 g8h8 f7f8 e8f8 f1f8,1470,en gr mt op
HKiGY,1k3rn1/p1R4p/3p2p1/1p1Np3/8/BP1n4/P5PP/6K1 b - - 1 30,g8f6 a3d6 f6e8 c7f7 e8d6 f7f8,1489,ab en
Kmljt,7k/1p4pp/p1qR1p2/2B1p3/7P/8/PP3PP1/6K1 b - - 0 29,c6e8 c5b6 h8g8 d6d8 e8d8 b6d8,1437,en fe
7ucH2,8/8/4P3/1Q6/8/2k4P/p1q3PK/8 b - - 0 54,a2a1q b5e5 c3b4 e5a1,1432,en sp
IYSpD,6k1/3bq1p1/p1rpp2p/1p2nR2/3QPN2/PB5P/1PP3P1/6K1 b - - 9 27,e5c4 f4g6 e7d8 f5f8 d8f8 g6f8,1433,ga
BvKwb,rnbq1r1k/ppp1bppp/3p1n2/8/4P3/3P2Q1/PPP1BPPP/RNB1K1NR w KQ - 4 7,g1f3 f6h5 g3g5 e7g5,1417,ge
EccAN,8/2R1kp2/3r2p1/3P3p/4KP2/6P1/8/8 b - - 3 45,d6d7 c7d7 e7d7 e4e5,1470,en ve
5YvSx,1k1r3r/ppp1p3/5bpp/Qb2np2/8/1B6/PPP2PPP/2K3NR w - - 0 16,a5b5 f6g5 f2f4 g5f4 c1b1 d8d1,1402,gr mt
37frR,r4qk1/1p1n1pbp/1RpP2p1/2P1p1N1/2B1P1b1/1R6/2QB1KPP/r7 b - - 6 26,d7c5 c4f7 g8h8 c2c5,1428,ab
Gl9NE,8/6kp/3p4/1pqPn3/5Q1P/6P1/6RK/8 w - - 3 47,g2f2 c5f2 f4f2 e5g4 h2g2 g4f2,1489,al en ga op
MZj1H,r7/pp2bRpk/4p2p/8/3P4/4BK1Q/1q4PP/8 b - - 1 25,a8f8 h3h6 h7g8 h6g7,1439,en fe mt
G4IE9,3n4/3k2p1/b3p1P1/3pP1N1/2pn1P1B/2P5/4K3/rB3R2 w - - 0 39,c3d4 c4c3 e2e3 a6f1,1413,ab sp
37y0s,r1b2rk1/pp4pp/4p3/3pPp2/1b3P1n/2NB2R1/PP3qPP/1RBQ3K b - - 1 16,b7b6 c1e3 f2g3 h2g3,1456,ge
5q4Us,3r2k1/4qp1p/p1rp2p1/2p1p3/P1N1Pn2/2Q4P/1PPR1PPK/3R4 w - - 9 25,c3e5 d6e5 d2d8 g8g7,1404,ve
7omEc,5k2/1b3p1p/3Rp1p1/1Q6/4PP2/1Pq5/6PP/r2R3K w - - 1 28,b5b7 c3e1 d1e1 a1e1,1430,en gr mt op
BLHn3,4R1n1/8/2r2q1k/3pR2p/3Pp1pP/4P1P1/Q4P2/2r2NK1 w - - 10 44,a2d5 c1f1 g1f1 c6c1 f1e2 f6f3 e2d2 f3d1,1472,al mt op
BJw3D,1Qq3k1/5pbp/6p1/p3P3/8/4P1P1/2rB1P1P/1R4K1 b - - 1 34,g7e5 b8e5 c2d2 b1b8 d2d8 b8c8,1443,en fe
4oab2,r5k1/pbpn2pp/1p1pp3/6N1/2PP1rq1/B1P3P1/P1Q2KBP/R6R w - - 0 18,g3f4 g4g2 f2e3 g2c2,1446,sp
K2QJh,6Q1/2p1kr2/p2p1r2/3Pp3/1pP1P2R/7p/PP1KN1q1/3B4 w - - 3 36,g8c8 g2g5 e2f4 g5h4,1418,ga
02Wga,5r1k/2r3p1/pp1N3p/2p4n/5p2/1B3P1P/PPP4B/R5K1 w - - 2 28,d6e4 c5c4 b3a4 b6b5 a4b5 a6b5,1428,ge
A4SvB,1nk5/R1p1Q2p/1pq2bp1/5p2/2P1p3/3rB3/6PP/2R3K1 w - - 2 30,e7h7 d3e3 h7g8 f6d8,1427,ve
Cmd9e,1k1r1b2/pp6/4R3/3pP1q1/N5pr/1PQ5/P5P1/2R3K1 b - - 3 30,f8g7 c3c7 b8a8 c7c8 d8c8 c1c8,1452,gr mt op
Ghwhm,2kr3r/ppp2ppp/2p1b1n1/7N/3bP3/5P2/PPPB1P1P/2KR1BR1 w - - 9 15,d2e3 d4b2 c1b2 d8d1,1469,ab al
0Qojf,4k2r/B4pp1/q2bp3/3p2Pp/1nnPP2P/PQ3P2/1PP5/2KR2NR w k - 1 19,e4d5 d6f4 c1b1 c4d2 b1a1 d2b3,1443,fe ga
MT89V,4r3/5R2/q7/8/1P2k1R1/1K6/P1P5/8 b - - 13 50,e4d5 f7f5 d5e6 g4g6 e6f5 g6a6,1438,en sp
HLhMR,8/7p/2kb1pp1/p3p3/r3P2P/2P1BP2/1K1R2P1/8 b - - 0 42,a4c4 b2b3 c4c5 e3c5,1415,en ge
IYTVD,6R1/8/5p2/7k/5p2/6r1/5K2/8 w - - 4 56,g8g3 f4g3 f2g3 h5g5 g3f3 g5f5,1488,en ve
BfV4q,r1k5/pqprp2R/2n1Q1pb/8/8/3P4/PPP3PP/R6K b - - 0 22,h6f4 h7h8 c6d8 h8d8 c8d8 e6g8,1485,al fe gr mt op
7nFrE,3rk2r/pNp2ppp/2p2n2/8/2b1P3/2b2N2/P4PPP/1RB2RK1 b k - 3 15,d8b8 b7d6 e8d7 b1b8 h8b8 d6c4,1460,ab
JamrW,8/8/P1bk4/4p3/1P2K3/8/8/5B2 w - - 1 49,e4d3 c6b5 d3c2 b5f1,1400,en sp
ICdYY,rn1q1rk1/ppp2pbp/5np1/8/2B1P1b1/2N2N2/PPPP2PP/R1BQK2R w KQ - 5 9,e1g1 g4f3 d1f3 d8d4 g1h1 d4c4,1434,ga
DkwMk,3rr1k1/Qpqnbppp/2p1b3/4p3/P3P3/1PNB3P/1BP2PP1/3R1RK1 w - - 1 16,a4a5 e7c5 a7c5 d7c5,1459,ge
6Kaq5,8/8/2k1p1p1/p1P2bP1/P1K5/2N5/8/8 w - - 3 47,c3b5 e6e5 b5a7 c6b7,1466,en ve
4eQ45,r1br2k1/2qB2pp/p2ppb2/6BQ/2p1P3/2N5/PPP3PP/R4RK1 b - - 0 17,f6g5 h5f7 g8h8 f7f8 d8f8 f1f8,1437,gr mt op
Ds4nK,r4k2/p3b1pQ/R6p/2pb4/3p2P1/4p3/PPB2r1P/R1B3K1 w - - 8 33,c2g6 f2g2 g1h1 g2g4 g6e4 d5e4 h7e4 g4e4,1401,ab ga
IOaWc,5r1k/6p1/4Q2p/p2p4/3Pb1P1/2P4P/1q3P2/2R2RK1 w - - 1 30,e6e7 f8f2 f1f2 b2c1 g1h2 c1h1 h2g3 h1g1 g3f4 g1f2,1407,al en
A5kMi,8/4Q1k1/3p2p1/p2P1q2/Pr3P1K/1pr5/8/1R4R1 b - - 2 42,f5f7 g1g6 g7g6 b1g1,1433,al en fe op
KAlO9,2k1r3/1pp4r/8/3Pp3/4R1p1/8/PP3PP1/2R3K1 w - - 0 27,e4g4 e8h8 f2f3 h7h1 g1f2 h1c1,1427,en sp
8twcC,r1b2rk1/1pq1bppp/p3pn2/2n1P3/P2N2B1/2N1B3/1PP3PP/R2Q1RK1 b - - 0 13,c7e5 e3f4 f6g4 f4e5,1465,ge
1Au92,8/4B3/4p1p1/1b2Pp1p/1P3P1P/2K2kP1/8/8 b - - 48 72,f3g3 e7g5 g3f2 c3d4,1466,en ve
MPJ6e,5r1k/6Rp/4N1p1/2pPq3/8/3P4/1PQ3PP/6K1 w - - 1 27,c2c3 e5e3 g1h1 f8f1,1430,en gr mt
GjCnf,1r2r1k1/p5pp/1n6/3pp1Pq/4b3/4P1QB/P2N1P2/R3N1K1 b - - 4 32,e4g6 h3g4 h5g5 g4e6 e8e6 g3g5,1448,ab
D7QXB,1r4k1/p4p1p/3P1Qp1/5p2/4q2P/8/PP6/K1R5 b - - 2 27,e4e6 f6e6 f7e6 d6d7 b8d8 c1c8 g8f7 c8d8,1484,en fe
F2xbn,8/5pkp/3Q2p1/2p5/1p3KP1/5P1P/PP6/2q5 w - - 5 38,f4g3 c1g1 g3f4 g1h2 f4e3 h2d6,1495,en sp
MN2vR,r7/ppbbr1p1/k2p3p/3P4/2p2Q2/N2qB3/PP4PP/3RR2K b - - 1 26,d3f5 f4c4 b7b5 c4c7,1463,ga
BSTfJ,2r1k2r/1p1bbppp/p3p3/q2pP3/3Q1P1P/2N5/PPP1B1P1/1K1R3R w k - 3 16,d1d3 e7c5 c3e4 c5d4,1424,ge
AyE5c,8/8/8/7p/2K3kP/8/8/8 w - - 4 61,c4d4 g4h4 d4e3 h4g3 e3e2 g3g2,1440,en ve
6imou,2r1b2k/2r3p1/4Q2p/pB1pPp2/P7/4q3/2R3PP/2R4K w - - 0 32,c2c7 e3c1 c7c1 c8c1 b5f1 c1f1,1441,gr mt
0u0TU,1r4k1/1q3pb1/p5p1/3NNpPp/b1pP3P/P1P5/4R1Q1/6K1 b - - 0 35,b8e8 d5f6 g7f6 g2b7,1435,ab ga
3Y3Eu,r4rk1/p2b1pp1/1p1p1n1p/n2Pp3/Q3P3/P1q1BN2/3NBKPP/RR6 w - - 4 19,a4b4 f6g4 f2e1 c3e3,1476,al
LsMmx,1k1r3r/ppp1qp2/5p1p/4P3/2N5/1Q2P3/PP2bPPP/R4RK1 b - - 0 17,e2f1 c4a5 f1a6 a5c6 b8a8 c6e7,1490,fe
IruEt,1r1rq3/2p3pk/p1b1p2p/P4p2/2PPpP2/4P3/2Q1B1PP/R2R2K1 w - - 1 24,a1b1 c6a4 c2a2 a4d1,1476,sp
FMiZu,r2qk2r/ppp2pp1/2np1n2/2b1p2p/2B1P1b1/2NP2Q1/PPP1NPPP/R1B1K2R w KQkq - 0 8,f2f3 h5h4 g3g4 f6g4,1486,ge
4MkaT,8/8/7p/b3PP1k/p1p2KpP/P2b2P1/1P6/4R3 w - - 1 40,e1e3 a5d2 e5e6 d2e3 f4e3 d3f5 e6e7 f5d7,1417,en fe ve
5SjhJ,3r2k1/4b3/7p/3rppp1/1p1B4/q3P2P/5PPQ/1RR3K1 w - - 0 34,d4e5 a3c1 b1c1 d5d1 c1d1 d8d1,1438,gr mt op
JkqYB,r4r1k/qp5p/p1n1pP1Q/2bpBp2/8/2PB3P/PP3p2/5K1R b - - 2 25,b7b5 f6f7 c6e5 h6f6,1429,ab mt op
5i67T,8/5pk1/PQ1p1pr1/8/2P1P2p/1P1B1r2/7P/7K w - - 1 38,a6a7 f3d3 b6g1 g6g1 h1g1 d3d1,1474,al en
6ZlD3,6k1/ppB3b1/2n2p1p/1P6/3Nb3/2P5/r3B1PP/2K4R w - - 0 25,b5c6 a2a1 c1d2 a1h1 c6b7 e4b7,1494,sp
11mtr,8/pbq2pk1/8/2p5/8/2N2P1r/PPP2NP1/3RR2K w - - 0 28,g2h3 b7f3 h1g1 c7g3 g1f1 g3g2,1416,en ga mt
1a4Su,r6r/4kp1p/p1pppqpQ/3p2N1/3P4/4P3/PPP1K1PP/7R b - - 2 17,c6c5 h1f1 f6f1 e2f1,1426,en ge
FAcPd,8/8/7p/p4p1P/1k3P2/1P6/1K6/8 w - - 2 40,b2a2 a5a4 b3a4 b4a4 a2b2 a4b4,1464,en ve
7nd5C,5r1k/pQ4p1/7p/8/8/6N1/P2q1rPP/1R2R2K w - - 2 27,g3h5 d2e1 b1e1 f2f1 e1f1 f8f1,1471,gr mt op
LbNWV,7r/p7/3k4/2n1p2p/4PrpQ/B7/P2q1PPP/2R3K1 b - - 1 30,h8c8 a3c5 d6c6 c5e3,1403,ab
JpF1x,r2r2k1/6pp/p1N2p2/1pRnp3/8/1P6/P4PPP/R5K1 b - - 1 29,d8d7 c5d5 d7d5 c6e7 g8f7 e7d5,1417,al en ga op
0varv,8/2p1kpp1/6b1/r1p3p1/p3P1P1/P1KN3P/8/R7 b - - 0 33,g6e4 a1e1 f7f5 g4f5 e7f6 e1e4,1437,en fe
HuFFL,r5k1/6Rp/5rPP/p4p2/8/PP1n1P2/3N2K1/8 b - - 1 35,g8f8 g6h7 f6h6 g7g8 f8f7 g8a8,1467,en sp
K1MtW,4r3/pp1k1p1p/2r1p1pP/nN1p2P1/1b1P1P2/1P2P3/P2BK3/2R4R b - - 4 22,a7a6 d2b4 a6b5 b4a5,1479,ge
EvoSo,3kr3/p4p1p/1pQP2pP/2p5/5q2/5P2/PP2r3/1K1R3R b - - 6 39,f4f5 b1a1 f5c8 c6c8 d8c8 d6d7,1473,al en ve
KsKy1,r5k1/p4ppp/1nQ1p3/q7/P2P4/4N3/5PPP/2R3K1 b - - 4 25,a5a4 c6a8 b6a8 c1c8 a4e8 c8e8,1412,en ga gr mt op
5dIPB,r4rk1/1pp2pp1/4b3/3nN3/q7/2QP2P1/P3PPBP/2R1K2R w K - 1 22,c3b3 a4a5 e1f1 d5e3 f2e3 e6b3,1410,ab
FQwJs,2r1k3/5R1p/p3p3/1p1r4/1Q1pp3/P2q2PP/1P4P1/K4R2 b - - 3 33,d5c5 f7f8 e8d7 f1f7 d7d6 f8c8,1495,al en fe
6zGQo,8/4R1pr/pq1k4/8/4R3/4PKP1/5P2/8 b - - 12 53,b6c5 e4e6 d6d5 e6e5 d5c4 e5c5,1477,en sp
ForCT,r1bqk2r/p1pp1ppp/2p5/2b4Q/4P3/8/PPP3PP/RNB1K2N b Qkq - 0 10,c5b6 c1g5 d8g5 h5g5,1466,ge
MAHnb,8/6p1/p2kp2P/1p5R/3P3P/P1PB1b1r/4K3/8 w - - 1 45,e2f2 f3h5 h6g7 h5f7,1435,en ve
0NYWd,2r3k1/1p1Q1ppp/p5n1/8/P2Pq3/1P5P/1B4P1/5R1K b - - 1 25,c8c2 d7f7 g8h8 f7f8 g6f8 f1f8,1490,en gr mt op
DHGUa,r2qk2r/pppb2pp/3p4/4ppNB/7Q/2P1n3/PP4PP/RN2K2R b KQkq - 1 13,g7g6 h5g6 e8e7 g5f7 e7e6 f7d8,1453,ab ga
5mO14,r2q3k/4bpp1/pp1p3p/2pP1b2/P1P1B3/2B3P1/1P1Q1P1P/4R1K1 b - - 0 23,f5e4 d2h6 h8g8 h6g7,1495,fe mt
GgV80,6R1/ppk5/8/1P2n3/2P2K2/4P1pB/8/6r1 b - - 2 44,e5c4 g8c8 c7b6 c8c4,1441,en sp
Dnjkx,r2qk2r/pp2bppp/4pn2/2ppB3/3P4/2PQP3/PP1N1PPP/R3K2R b KQkq - 0 10,f6d7 e5g7 h8g8 d3h7 g8g7 h7g7,1404,ge
HJfVS,8/1p5p/8/4k3/2P1pp2/2K1P2P/1P6/8 w - - 0 46,e3f4 e5f4 c3d2 f4f3,1428,en ve
DfCeY,1r4k1/5ppp/p3pn2/3p4/P7/4qPQ1/1R4PP/1R5K b - - 0 28,b8b2 g3b8 b2b8 b1b8 f6e8 b8e8,1498,en gr mt op
MDFR0,3R1r2/ppp2bpk/1bn4p/4p3/4N1QN/2P4P/PPq2PP1/4R1K1 b - - 0 23,f8d8 g4f5 h7g8 e4f6 g7f6 f5c2,1414,ab ga
6hSS7,3k4/Nppr1pp1/8/7p/5Qb1/2pq4/P4PPP/1R3RK1 w - - 1 25,b1b7 d3f1 g1f1 d7d1,1428,al mt op
BJh8h,7k/1p4p1/7p/2Pq4/1P6/P3Q3/R2KNr1P/8 w - - 11 39,d2c3 f2f3 e3f3 d5f3,1473,en fe
9mfK5,6k1/1R3R1p/3p2p1/p7/2P5/PP1nr1KP/8/8 w - - 8 39,g3g4 d3e5 g4f4 e3f3 f4e4 f3f7,1461,en ga sp
LCJn5,rnbq1rk1/ppp2pp1/7p/2bpP3/3N1B2/1B3P2/PPP3Pn/RN1QR1K1 b - - 1 11,c5d4 d1d4 h2f3 g2f3,1458,ge
FTHlV,1r6/5Qpk/1p3n1p/p4q2/2B1p3/2P4P/P4PP1/3R2K1 b - - 0 31,e4e3 c4d3 e3f2 g1f1 f5d3 d1d3,1415,en fe ve
9XSHl,B3r3/pQ2bp1p/1p5k/5p2/3P3q/8/PPP1R2P/2K4R w - - 0 29,h1e1 e7g5 c1b1 h4e1 e2e1 e8e1,1400,gr mt
MeMYc,7R/7p/4k3/1p4p1/1B4Pn/Pr6/8/7K w - - 0 53,h8h7 b3h3 h1g1 h4f3 g1f2 h3h7,1476,ab en
8PUar,3r2k1/ppp2p2/5Pp1/6N1/8/2P1r3/PPB4R/7K w - - 0 33,c2b3 e3e1 h1g2 d8d2 g2h3 e1e3 h3g4 d2h2,1428,al en
AK9J7,5rk1/1r3p1p/5Pp1/6P1/2R2p2/7P/pPP2P2/1K4R1 w - - 0 28,b1a2 f8a8 a2b1 b7a7 b2b4 a7a1 b1b2 a1g1,1469,en sp
38zgM,rnbqkb1r/pp1ppppp/1n6/2p1P3/8/1B6/PPPP1PPP/RNBQK1NR w KQkq - 0 5,d2d4 c5c4 b3c4 b6c4,1437,ge
9Twx6,5r2/pp2p3/2p3kp/4P3/3rN1b1/PBP1RP2/1P6/2K5 b - - 0 26,d4d8 f3g4 f8f1 c1c2,1444,en ve
IFzbc,1k1r4/pp2br1p/2n4p/4P3/8/2N4Q/PqP3PP/1R3R1K w - - 0 17,f1f7 b2b1 c3b1 d8d1 f7f1 d1f1,1442,ga gr mt op
BqkYf,4r1k1/1p1r2p1/p2q2pp/3p4/2PQnP2/3R3P/PP4P1/4BRK1 b - - 6 30,d5c4 d4c4 g8h7 d3d6,1434,ab
GbtXr,8/p2r4/1p3kp1/4n2p/5NqP/2P1QP2/P3K3/5R2 b - - 0 36,g4h4 e3e5 f6e5 f4g6 e5f6 g6h4,1469,al en ga op
A7ed0,r1b2r1k/4Np1p/p2p2p1/6Pn/1p2P3/1B1P4/1PP5/1K3R1R b - - 1 27,h5g3 e7g6 h8g7 g6f8,1437,fe
Fzl0G,R7/8/6p1/4rk1p/7P/5PK1/8/8 b - - 7 55,e5e1 a8f8 f5e5 f8e8 e5f6 e8e1,1444,en sp
A8hYC,7r/1p1k3p/1q2n3/1Np1P1p1/2Pp1r2/7Q/PP3PPP/3R1RK1 w - - 0 25,h3h6 f4h4 h6f6 h8f8 f6f8 e6f8,1444,ge
FYQUw,r1b2rk1/pp3ppp/2nq4/2N1b3/3p4/1B1P4/PPP1NPPP/R2Q1RK1 w - - 1 13,c5e4 e5h2 g1h1 d6h6,1412,ve
1qLFt,5r1k/4n1p1/7p/1Q2R3/3q3B/8/5PPP/6K1 w - - 0 32,h4e7 d4f2 g1h1 f2f1 b5f1 f8f1,1493,en gr mt
GpYLA,8/4q2k/3r2pp/p3p3/4Q2P/8/6P1/4R2K b - - 1 46,d6d4 e4d4 e5d4 e1e7,1446,ab en
0tfQ2,r2qrk2/pb2bp2/5npp/2p1N3/3p3B/3R3P/PPP1QPP1/1N2R1K1 b - - 1 22,e7d6 h4f6 d8f6 e5d7 f8g7 d7f6,1451,al ga
EzQbA,2r3k1/2r2pp1/1p2p2p/pP1pP3/7Q/1q3N2/5PPP/R4RK1 w - - 0 24,f1b1 b3b1 a1b1 c7c1 f3e1 c1b1,1423,al fe op
8Kh1k,5rk1/pp5p/3qb1p1/2pp4/6P1/2PBP2Q/PP6/1K5R b - - 4 24,d6e7 d3g6 h7g6 h3h8 g8f7 h1h7 f7e8 h7e7,1459,en op sp
FIrfb,r1b2r1k/pp3pp1/2p2b1p/3p3Q/q7/P1P1BN2/1PP2PPP/2KR3R w - - 1 17,h2h4 c8g4 h5g4 a4g4,1458,ge
Fq69D,8/8/6p1/5p1p/2kp1P1P/4pK2/N7/8 b - - 0 48,d4d3 f3e3 d3d2 e3d2 c4d4 a2c3,1487,en ve
LHBno,5r1k/3n1Bpp/b2r2q1/Q3p3/P7/2P1B3/5RPP/4R1K1 b - - 0 26,f8f7 a5d8 d7f8 d8f8 f7f8 f2f8,1428,gr mt
MhUv5,5rk1/6b1/8/6Q1/4P3/3P1qP1/P4P1K/5R2 w - - 1 31,g5e3 f3e3 f2e3 f8f1,1497,ab en
Hr1C4,3b3R/1k3p2/p2q2p1/1p2p3/3r1P2/3B4/PPP3Q1/1K6 b - - 0 30,d6d5 g2d5 d4d5 d3e4 b7c7 e4d5,1425,al en fe
8ZwLh,5k2/5ppp/4p1b1/3r4/1N1P4/2R4P/P4PP1/6K1 b - - 0 31,d5d4 c3c8 f8e7 b4c6 e7d7 c8d8 d7c6 d8d4,1496,en ga sp
Es5ER,5rk1/1p3rp1/p1pppq1p/4p3/1PP1PnP1/P2P1P1P/3Q1B1K/1R3R2 b - - 2 24,f4h3 h2h3 f6f3 f2g3 f3f1 b1f1,1463,ge
E8paV,r4rk1/pp3pbp/2q1b1p1/4p3/7P/2P1B3/PP1QBP2/1K1R3R b - - 0 16,a8d8 d2d8 f8d8 d1d8 g7f8 e3h6 c6h1 b1c2,1429,fe op ve
KvKnb,1rr3k1/1b2Rppp/p6q/1pQ5/8/P4B2/1PP3PP/4R1K1 b - - 0 24,b7f3 c5c8 b8c8 e7e8 c8e8 e1e8,1413,gr mt op
1q4Qt,6k1/p1r3pp/4pp2/2p5/5Q1P/B4B2/PP3qPK/8 b - - 1 29,e6e5 f3d5 g8f8 f4f2,1429,ab en
5suY9,8/p7/8/8/1P2p3/4Nk2/1r6/4KN2 w - - 6 48,e3c4 b2b1 e1d2 b1f1,1477,al en sp
1i5DV,r4rk1/ppq2ppp/2p2n2/2Ppb3/1P6/P2QP2P/4NPP1/1RB2RK1 b - - 0 16,a7a6 f2f4 f6e4 f4e5,1435,ge
7eOZm,8/8/8/2k3Kp/7P/8/8/8 b - - 5 57,c5d5 g5h5 d5e6 h5g6 e6e7 g6g7,1423,en ve
IatQn,r2q1Rk1/pp4pp/3p4/P1pNp3/2P1P1r1/3P4/P4QP1/5RK1 b - - 5 24,d8f8 f2f8 a8f8 d5e7 g8h8 f1f8,1419,al en gr mt
GSGmi,rn1qbr1k/1pp3pp/p2p1pn1/3N1P1Q/P1B1P3/5R2/1PP3PP/R1B3K1 b - - 0 17,g6e5 h5h7 h8h7 f3h3 e8h5 h3h5 h7g8 d5f6,1439,ab al mt op
0ZbDt,8/5Npk/R6p/1p6/4p1n1/8/3r2r1/K6R b - - 3 38,e4e3 f7g5 h7h8 a6a8 d2d8 a8d8,1455,en fe mt
LQsoU,3r2k1/pp1P1ppp/1q6/4P3/3p1P2/3Q2P1/PP5P/3R2K1 w - - 1 31,d3d4 d8d7 d4b6 d7d1 g1f2 a7b6,1407,en fe op sp
B53Sp,2k5/1pp2p2/p1q1p1p1/4PbPp/7r/2N5/PPP1Q3/2KR4 b - - 1 28,c8b8 d1d8 b8a7 e2f2 b7b6 f2h4,1436,en ga
HxA8j,4r3/1k6/p5p1/KpR1p3/3p4/PP3P2/3N4/8 w - - 4 39,c5d5 b7c6 d5b5 a6b5,1489,en ge
2USbW,8/8/P2pk1pp/1P2p3/N2b4/r5PP/8/1R5K w - - 1 46,b5b6 a3a4 b6b7 d4a7,1496,en ve
CrKpx,5r2/pQ6/4k3/2q2p1B/2Pnp3/8/PP3PPP/2KR4 w - - 1 27,g2g4 c5c4 c1b1 c4c2 b1a1 c2d1,1423,en ga gr mt
60Cey,1k2rRr1/ppp3Pp/6q1/8/2p5/4B3/PP2Q1PP/6K1 b - - 2 23,g8g7 f8e8 g6e8 e3a7 b8a7 e2e8,1485,ab en
MXeFg,1r1qr1k1/2p1nppp/b2ppn2/8/Q2P4/B1P1PN2/P4PPP/1R3RK1 w - - 0 16,a4a6 b8a8 a6d3 a8a3,1451,sp
1Kb9y,r4rk1/p1b3p1/1ppq1nQp/3p4/3P3P/P1NBPnP1/1P3P2/R1B2RK1 w - - 1 24,g1h1 f3h4 f2f4 h4g6,1424,ge
AqbzM,8/8/8/1pK2k2/8/8/P7/8 b - - 2 49,f5e5 c5b5 e5d6 b5b6,1470,en ve
AX20w,5r1k/pp1Q2p1/7p/8/8/5B2/Pbq3PP/3R3K w - - 0 29,d7b7 c2d1 f3d1 f8f1,1400,en gr mt op
JlBBh,3R4/p1r3bp/6p1/3k4/3p1P2/1P1K2BP/P7/8 b - - 2 36,d5e6 f4f5 e6f5 g3c7,1415,ab en
52vP2,2rqkbr1/p3p3/1n5p/2p2Q2/7B/2N5/PP2N2P/R6K b - - 3 26,d8d7 f5h5 e8d8 a1d1 d7d1 c3d1,1413,fe
910CR,r2k4/ppp3Rp/4r3/8/4P2P/P1P1b3/KP5P/R7 b - - 0 30,e6e4 a1d1 d8e8 g7g8 e8f7 g8a8,1457,en sp
6ZtG9,r3k2r/1ppnqppp/3p1n2/p1bPp3/2P3b1/P1NBPN2/1P3PPP/R1BQK2R w KQkq - 3 9,e1g1 e5e4 c3e4 f6e4,1455,ga
C9BFt,rnb1k2r/ppp2pbp/3p2p1/4p1qn/7P/1P2P3/PBPPBP2/RN1QK1NR b KQkq - 0 8,g5g2 e2f3 c8g4 f3g2,1471,ge
JMlIL,8/8/5r1p/4p3/4K2P/6P1/R4Pk1/8 b - - 1 51,f6f2 a2f2 g2f2 g3g4,1438,en ve
EPD1G,6k1/6p1/1Q1p3p/2pP4/6R1/5R2/3q2PP/2r3K1 w - - 1 31,f3f1 d2e3 g1h1 c1f1,1452,al en gr mt
CY2W0,8/8/4Kp2/2k1pP1p/p2b1p2/5P1P/B5P1/8 w - - 2 41,e6f6 e5e4 f6g5 e4e3,1429,ab en
GzFwX,4rr1k/5pp1/4p2B/3pP3/3n2NQ/3q3P/5PP1/5RK1 b - - 0 33,d3h7 h6g7 h8g7 h4f6 g7g8 g4h6 h7h6 f6h6,1497,al fe op
0BWMu,5r2/4k1p1/p3p3/2P3pR/8/6P1/r4PK1/7R w - - 0 32,h5g5 a2f2 g2h3 f8h8 h3g4 h8h1,1462,en sp
I4R2G,2kr4/ppp2pp1/3p4/2b1pP1r/2PnP1qp/2NP4/PP2N2K/R1BQ1R2 w - - 1 17,f1g1 d4f3 h2h1 g4h3,1456,ga mt
8SHDq,rn2kbnr/pp2p2p/1qp2pp1/3pP3/N2P1P2/5P2/P1PB3P/R2QKB1R b KQkq - 2 12,b6d4 c2c3 d4b6 a4b6,1465,ge
GBMgG,8/8/4K1q1/1p6/k7/5Q2/4PP2/8 w - - 0 51,f3f6 g6f6 e6f6 b5b4,1458,en ve
9Tu5T,1k3r2/pp2R1b1/6p1/Q7/3p3p/7P/P4qPK/8 b - - 1 33,g7e5 a5e5 b8a8 e7e8 f8e8 e5e8,1408,en gr mt
FZnFX,2k5/pppr1pp1/6bp/8/1P1nPB2/P4P2/4B1PP/3R2K1 w - - 2 23,e2c4 d4f3 g2f3 d7d1,1499,ab en
Dw5Fs,r2q2k1/pbpp2pp/1p5b/4Pp1P/2P2PQ1/3P4/PP2N1B1/R5RK w - - 0 21,g4f5 d8h4 f5h3 h4h3,1424,fe mt
47Oyd,r3n2r/pppqppk1/2np2p1/6P1/3PP3/2N2B1P/PPPQ1P2/R3K2R w KQ - 1 14,f3g4 d7g4 h3g4 h8h1 e1e2 h1a1,1457,sp
C3E9j,r1bqk2r/pp3ppp/2nb1n2/3p2B1/3p4/2N2NP1/PP2PPBP/R2QK2R w KQkq - 0 9,c3d5 d8a5 b2b4 a5d5,1452,ga
7KpuA,2kr3r/1b1n1p2/pp2p1p1/q2pP2p/P7/R2B2P1/1BP1QP1P/5KR1 b - - 3 21,d7c5 b2c3 a5a4 a3a4,1428,ge
935J6,2Q2rk1/p5pp/8/8/4p3/P2pqnP1/1P4K1/R6R w - - 2 28,c8c4 g8h8 h1h7 h8h7 a1h1 h7g6,1424,en ve
Koa7l,k5R1/ppr1q3/8/3Rr2p/8/P1P1P2P/1P6/1K6 b - - 1 36,e7e8 d5d8 c7c8 d8c8 e8c8 g8c8,1428,en ga gr mt
7luPX,6k1/1p4p1/2p3B1/p2p3P/P2P2P1/R1P2Nb1/1r6/5K2 w - - 0 36,f3g1 b2f2 f1e1 f2a2 e1d1 a2a3,1459,ab en
6fL6d,6rk/pb3p1p/1p2pPpQ/4P3/4q3/3p1R2/PPr3PP/5R1K b - - 9 24,d3d2 h6h7 h8h7 f3h3 e4h4 h3h4,1482,al mt op
49zGP,2kBr3/ppp2p1p/2n5/5q2/2P5/1P2P1P1/P1bP2BP/R4QK1 b - - 1 18,e8d8 g2h3 f5h3 f1h3,1473,fe
0KvH5,6Q1/1kp2p2/p2p4/1p1B4/8/8/PPK3P1/5nq1 b - - 11 44,b7b6 g8b8 b6c5 b8a7 c5d5 a7g1,1423,en sp
LMvxJ,r3kr2/1b1p1p1Q/p1n1p3/qp4B1/3bP3/PBN5/1PP2PPP/R4RK1 w q - 0 16,g5h6 f8h8 h7h8 d4h8,1498,ge
KVxUA,2r3k1/5pp1/p7/1p3PP1/2q1P3/PR1Q4/4r3/1K5R b - - 4 29,c4e4 d3e4 e2e4 b3h3,1444,en ve
4fhsC,r1b2k1r/pp1n1ppp/2p5/2Qp3q/5B2/1NN3P1/PPP4P/2K1RB2 b - - 0 16,d7c5 f4d6 f8g8 e1e8,1498,ga gr mt
DNU8O,1r4k1/4bppp/1q6/1Bp1p3/P2rP3/2Q2P2/1P4PP/R2R2K1 w - - 6 24,d1d3 d4d3 b5d3 c5c4 g1h1 c4d3,1421,ab
5z6RH,r3q2k/pQ2b3/2p2p1p/8/P2P1n2/2N2b2/1P3PPP/R3R1K1 b - - 0 20,f3g2 e1e7 e8g8 e7h7 g8h7 b7a8 h7g8 a8g8,1424,al
8EzaX,r5k1/p1bP1p1p/bp4p1/8/4B1P1/3R3q/PP3P2/2RQ1K2 w - - 0 30,e4g2 a6d3 f1e1 h3g2,1434,fe
CWTgb,1r4k1/p4p2/2b1pqpQ/2pP4/2B5/7R/P1P3PP/6K1 b - - 0 26,e6d5 h6h7 g8f8 h7h8 f6h8 h3h8 f8e7 h8b8,1413,en sp
IeBjw,r1b1k2r/1p2bppp/pqn1pn2/3p4/3P1B2/P1NB1N1P/1PP2PP1/R2Q1RK1 b kq - 1 10,b6b2 c3a4 b2a1 d1a1,1409,ge
DVaQI,2k5/p1p4p/2p5/3Pq3/8/1P2K3/P5QP/8 w - - 2 34,e3d3 e5d5 g2d5 c6d5 d3d4 c7c6,1443,en ve
CPJuO,1b2k1r1/1p1NnpBp/p3p3/7b/8/P1r4P/1P3PP1/3R1RK1 b - - 1 19,g8g7 d7f6 e8f8 d1d8,1469,ga gr mt
J0hxX,5r2/4k3/1p6/1pPp2r1/1B4p1/1P1Npp2/2P4P/5KR1 b - - 0 38,e7d7 c5c6 d7c6 b4f8,1443,ab en
DFPCm,5rk1/pb3pp1/1p4rp/8/1P1N4/P1NRP1qP/3Q1Rp1/6K1 w - - 4 25,e3e4 g3h2 g1h2 g2g1q,1459,al mt
JbwFd,r3kb1r/1p3ppp/p1n1p3/q2p4/3P4/P3PN1P/1P1n1PP1/R2QKB1R w KQkq - 0 13,d1d2 f8b4 a3b4 a5a1,1448,fe
D8zl8,8/5ppk/5rr1/7p/3P3q/P2QP1P1/1P3PK1/R2R4 w - - 0 36,d1h1 f6f2 g2f2 h4g3 f2e2 g3g2 e2d1 g2h1 d1c2 h1a1,1454,al en fe op sp
5VDYC,7k/8/3r4/p1r3p1/P1p3Pp/2R4P/2Qp1PK1/3Rq3 b - - 4 46,e1e2 c3e3 e2e3 f2e3,1473,en ge
E7ENv,2b3k1/4rp1p/pq2p1p1/3n2N1/R7/4P3/1P2BPPP/1Q4K1 w - - 0 24,g5f3 d5c3 b1c2 c3a4 c2c8 g8g7,1448,ve
HghMK,2k5/ppp2Q2/4r2p/6p1/5p2/4q2P/PP4P1/3R3K b - - 5 25,e6e8 f7d7 c8b8 d7d8 e8d8 d1d8,1419,en gr mt op
74Izl,8/1p4k1/2p5/2P3pP/1P4P1/P1rp1R2/5K2/8 w - - 0 43,f2e1 d3d2 e1d2 c3f3,1482,ab en
95jln,r2q2k1/ppp3pp/4bp2/3p4/2r5/1Q2PB2/PP4PP/3R1RK1 b - - 5 18,d5d4 d1d4 c4d4 b3e6 g8f8 e3d4 d8d4 g1h1,1480,sp ve
J2Xlo,r4rk1/4qppp/p7/1p1bp3/3n1P2/P2B4/1PPQ2PP/R1B2RK1 w - - 0 16,c2c3 d4b3 d3h7 g8h7,1452,ga
7RA96,rn3rk1/pp3ppp/3bp3/2pp4/2PP2Bq/P1N1P3/1P3P2/R1BQ1RK1 w - - 3 15,g1g2 h4h2 g2f3 f7f5 g4h3 h2h3,1497,ge
MLvY0,5rk1/1B3ppp/P7/5b2/q7/1R2Q3/5PPP/r1R3K1 w - - 7 28,b3c3 a4d1 c1d1 a1d1 e3e1 d1e1,1400,gr mt op
MOfYA,r3r1k1/pp3ppp/4b3/2bNq3/2BpP3/7P/PP3PP1/R2QR1K1 b - - 1 17,c5d6 f2f4 e5f4 d5f4,1505,ge
HWXLO,rn3rk1/pp3R1p/2p3bQ/3B4/8/2N1q3/PPP3PP/5R1K b - - 0 17,e3h6 f7f8 g8g7 f8g8,1560,ab mt
8Xp3x,4r1k1/6pp/2p2p2/3p3P/1p6/1P3Q2/P2q4/BKR5 w - - 0 37,a1b2 e8e2 f3e2 d2e2,1588,en
DQ40C,5r2/4P1kp/p2q1np1/2pP4/3r4/2Q5/P5PP/4RRK1 b - - 0 30,f8f7 f1f6 d6e7 e1e7,1531,fe
JU2RC,r3r1k1/pp5R/2p5/3p3n/8/2pBq3/PPQ1N1n1/R2K4 w - - 1 30,h7h5 e3g1 e2g1 e8e1,1565,mt op
5g6p8,3k4/6p1/2p2b1p/p3pN1P/Pp2P1P1/1BP2P2/1P2b3/2K5 w - - 1 27,b3d1 f6g5 f3f4 g5f4 c1c2 b4b3 c2b3 e2d1,1564,al en
AlDJM,8/4pQbk/6pp/1pp1q3/8/2P1N1P1/1P2RPPK/3r4 w - - 4 32,f7f4 e5h5 f4h4 h5e2,1576,en ga
GGoC7,8/1B1k1p2/p2pnB2/4P3/6r1/r7/2R4K/8 b - - 0 41,e6f4 b7c8 d7e8 c8g4,1533,en sp
8H3me,3r3r/1bQ1nkbp/4ppp1/1B6/4P1P1/5P2/PPP4P/2K3NR w - - 2 18,c7b7 g7h6 g4g5 h6g5 f3f4 g5f4 c1b1 d8d1,1571,gr mt
9c5y3,7k/8/1p1p1q2/3B3p/1P1b2p1/6P1/4QP1P/6K1 b - - 1 41,d4f2 e2f2 f6a1 g1g2,1538,en ve
M222k,8/8/2p1k2p/1pP5/1P3K2/2P2P1P/5N2/7r b - - 7 58,h1h2 f4g3 h2f2 g3f2,1548,en ge
7v8vI,1k1r3r/1bp3q1/p3B2p/1p2P1p1/3N1p2/P1Q1nP1P/1P1N3B/4R1K1 b - - 0 28,g7e5 d4c6 b7c6 c3e5,1506,ab ga
8lS25,4r1k1/2Q3p1/p4p1P/Pp1b4/q6P/8/1B6/1K4R1 b - - 2 37,d5e4 b1c1 a4c4 c7c4 b5c4 g1g7 g8h8 b2f6,1519,en fe
GvvBV,4rr2/p1pR3p/1p4pk/8/8/P1pP2Q1/2P1qPPP/5RK1 w - - 9 28,g3c7 e2f2 f1f2 e8e1 f2f1 e1f1,1534,en mt op
IZc1z,8/1p3nbk/5p2/p7/4R3/2Nn2qP/PPQ5/R6K w - - 7 35,e4g4 g3h3 c2h2 d3f2 h1g1 h3h2 g1h2 f2g4,1592,al fe ga
AeRY4,8/p5b1/2Q3kp/2p1pp2/5B1P/2P3P1/PP5K/3q4 b - - 3 33,g6h5 c6e8 h5g4 e8g6 g4f3 g6h5 f3e4 h5d1,1590,en ga sp
3dhUY,2k2r2/pp3p2/8/3R4/4p1P1/4q2P/PPPQ4/2K5 b - - 1 32,e3h3 d5c5 c8b8 d2d6 b8a8 d6f8,1525,en ga gr mt
E197b,3r2k1/Q1p2p2/5n1p/3q2p1/4r3/5NB1/PP4PP/R6K b - - 0 21,d5d1 a1d1 d8d1 f3g1,1535,ve
BGqsa,r3k2r/pp1nnppp/4b3/2bp4/5B2/2P2B2/PP2NPPP/RN2K2R b KQkq - 4 10,d7b6 b2b4 c5f2 e1f2,1509,ge
GmzoK,5rk1/1p4pp/p4n2/3p4/1P6/P1qB1Q1P/2P3P1/5RK1 b - - 9 27,c3a3 d3h7 f6h7 f3a3,1553,ab en
1DW4Z,r1bq1rk1/ppp2ppp/8/3B3Q/5b2/2N5/PPP2PPP/3RR1K1 b - - 3 18,d8g5 h5f7 f8f7 e1e8,1528,fe mt op
0dCAh,r1b1qr1k/pppn2bp/3p2p1/3B2B1/3pP3/3Q4/PPP2PP1/R3K1NR b KQ - 0 13,c7c6 h1h7 h8h7 d3h3 g7h6 h3h6,1524,al mt op
8v0Mv,8/1PbPB3/8/8/8/1K1k4/8/5r2 w - - 1 65,b7b8q f1b1 b3a4 b1b8 d7d8r c7d8,1502,en sp
9a44x,r3r1k1/pQ3ppp/1n1p1q2/8/8/3N3P/P4PP1/2RR2K1 b - - 0 22,e8e7 b7a8 b6a8 c1c8 e7e8 c8e8,1540,ga gr mt op
9GHHk,8/8/7p/3p1P2/6P1/3nPk1P/P7/6K1 w - - 1 48,f5f6 d3e5 g1f1 f3e3 f1e1 d5d4,1553,en ve
Hk4xQ,8/1p3k1b/2p4p/3p2pN/p2P4/P1P2PP1/1P2K3/8 w - - 1 36,e2e3 h7g6 h5f4 g5f4,1574,en ge
HZzYf,6k1/5p1p/1pq3p1/2b4r/P3P3/2N3P1/P1Q3KP/4R3 w - - 1 35,c3d5 h5h2 g2h2 c5g1 h2g1 c6c2,1594,ab al en op
3F2Yu,r3r3/3p1kpp/4pn2/2B5/1PP1bP2/q1QB4/P2K2PP/R5R1 w - - 3 28,g1e1 a3c3 d2c3 a8a3 c3b2 a3d3,1548,al sp
JFSAp,2Q5/1p2rkpp/pb3p2/1P1R4/P1n5/2P3q1/R3p1PP/1N5K w - - 1 31,a2e2 g3e1 e2e1 e7e1,1518,gr mt op
ECQc4,8/k2P1p2/5Pp1/pp4Pp/3p3P/PP6/4RK2/7q b - - 6 55,h1a8 e2e8 a8c6 d7d8q c6c2 e8e2,1537,en ve
1mkry,5r1k/pp2p1bp/3p2p1/3Qp2r/q3P3/2N2P1P/PPP3PK/3R1R2 b - - 7 23,a4c2 d1d2 c2d2 d5d2,1589,ge
HcJkF,r5k1/1b4pp/pp1q4/4rp2/2p1B3/2P1QP1P/P5P1/3RR1K1 b - - 1 26,d6e7 e4d5 b7d5 e3e5 e7e5 e1e5,1573,ab
HPgDC,rn1q1rk1/1b2n1bp/p2p1pp1/2pP4/1p2NB2/5N2/PPP1BPPP/R2QK2R b KQ - 1 14,e7d5 e2c4 b8d7 c4d5 b7d5 d1d5,1515,fe
2MY9e,8/7k/6R1/3p1K1p/2bP4/4r1P1/3R2P1/8 w - - 1 60,d2b2 c4d3 f5f4 e3e4 f4g5 e4g4 g5h5 g4g6,1565,en sp
DZkK4,2r5/p7/6Q1/3pq3/Pk6/4P3/3n2PP/2R3K1 w - - 3 29,c1c8 e5e3 g1h1 e3e1,1506,en gr mt
Ht17D,r2q1rk1/pp1n1pbp/1npp1Pp1/8/3P4/2NBBQ2/PPP3PP/R4RK1 b - - 0 13,d7f6 e3g5 b6d7 c3e4 f6e4 g5d8 g7d4 g1h1,1565,ve
HjpVM,r4rk1/1n3pp1/1p5p/pP2P2n/P3P3/2NB1Nqb/6P1/R1B3QK b - - 0 25,h3g4 c3e2 g4f3 e2g3,1576,ge
J91g8,2r1r3/6pk/1p4Np/p4Q2/3P4/4p1P1/Pq5P/5R1K b - - 7 32,e3e2 g6f8 h7h8 f5h7,1511,ab en mt
F9soy,r3k2B/2p1qp2/p1pb3n/3p3p/5Pb1/1PN1P1Q1/P1PP2PP/R3K2R w KQq - 5 13,h8d4 h6f5 g3f2 f5d4,1580,fe
M5JqS,r3r3/pQ2Npk1/2p4p/8/2KP4/4Rq2/PP3n2/1R6 b - - 3 28,f3g4 e3g3 g4g3 e7f5 g7g6 f5g3,1590,al fe ga op
IRWL4,2q5/7k/6pp/2KP4/8/6b1/PQ3P2/4R3 w - - 1 38,c5d4 c8h8 d4d3 h8b2,1571,en sp
ANWHr,3r2k1/p4p1p/4p1p1/1P6/2nBQ3/q3P3/5PPP/2R3K1 w - - 1 28,c1a1 a3a1 d4a1 d8d1,1523,en gr mt op
F1aqE,8/3R4/6p1/8/1k6/p1nK4/5P1P/8 w - - 0 46,f2f4 a3a2 d7a7 c3a4,1543,en ve
C9N5D,r3k2r/pp1n1pp1/2pbp3/5b1p/4N1nq/3P3P/PPP1BPP1/R1BQ1RK1 b kq - 1 13,d6c7 c1g5 h4g5 e4g5,1560,ge
8xak9,r4rk1/1b2bpp1/p1qpp2p/1p3P2/4n2B/PBN5/1PP3PP/R2Q1R1K w - - 0 16,h4e7 e4g3 h1g1 c6g2,1598,ab mt
DpKr6,3r2rk/1p3p1p/pqb1pPpQ/3p4/P4P2/1P1B1R2/2P3PP/R6K b - - 4 25,b6d4 h6h7 h8h7 f3h3,1580,al mt op
51iqx,6Q1/8/2qbkp2/4p3/5P1P/6K1/8/8 b - - 9 65,e6f5 g8g4 f5e4 g4f3 e4d4 f3c6,1582,en sp
E9X95,4r2k/p4Qpp/5n2/8/1PBPp3/4q3/P6P/1K3R2 b - - 0 21,e3c3 f7e8 f6e8 f1f8,1509,en gr mt op
KIRoS,8/8/8/2p5/P5R1/1PKp1k1r/8/8 w - - 6 57,g4c4 f3e2 c4e4 h3e3 e4e3 e2e3,1592,en ve
M75mU,rnb1k2r/1p2bpp1/p2ppn1p/8/4PP1B/1N1Bq3/PPP1N1PP/R2QK2R b KQkq - 3 11,g7g5 h4f2 e3f2 e1f2,1560,ge
EWIn8,r1b2rk1/ppppqppp/2n4n/6N1/2B1N3/4P3/P1Q2PPP/2R2RK1 b - - 7 15,d7d6 e4f6 g7f6 c2h7,1517,ab mt op
CyQMS,r3r1k1/pp1n1pb1/1q4pp/2p4n/4QP2/2NPB2N/PPP3PP/1R3RK1 w - - 3 17,e4f3 e8e3 f3e3 g7d4 e3d4 c5d4,1562,fe op
7ua8L,6k1/R4p2/6pp/4PK2/5PPP/8/pr6/8 w - - 0 37,f5f6 b2b6 f6e7 b6b7 a7b7 a2a1q,1599,al en
BuCJO,6k1/5p1p/3bppb1/3p4/1p1P4/1NP2P2/rP3RPP/5NK1 b - - 1 23,g6d3 b3c1 d3c4 c1a2,1571,en ga
BHsvZ,6r1/8/8/8/8/6K1/4k2p/7R w - - 4 69,g3h2 e2f2 h2h3 g8h8 h3g4 h8h1,1579,en sp
9xtTF,4r2k/p5pp/1qp2p2/3nrb1Q/1P6/P5P1/3B1PBP/3RR2K b - - 9 30,b6f2 h5e8 e5e8 e1e8,1542,gr mt
LM8kC,6k1/p3pp1p/6p1/2q5/4P3/1Q3BP1/P2r1R1P/6K1 w - - 1 25,b3b8 g8g7 f3e2 d2e2,1510,en fe ve
1ZedU,r2k2nr/ppN1ppb1/2np2p1/8/2PP4/4BPP1/PP3KBq/R2QR3 b - - 1 16,d8c7 e1h1 h2h1 g2h1,1568,ge
InoAC,2kr1b1r/1p1b1p1p/p1n1pp2/2p1q3/2P5/N3B3/P1PN1PPP/1R1Q1RK1 b - - 3 14,f8d6 d2f3 e5e4 d1d6,1560,ab
Eesfz,8/p4R1k/2r1p2P/p2pPp2/r4Bp1/6P1/5P2/5K2 b - - 2 47,h7g8 h6h7 g8f7 h7h8q,1556,al en
2LeuO,6k1/2qr1p1p/QRp1p1p1/8/2P3P1/4Nn1P/5P2/5K2 b - - 2 37,c7h2 a6c8 g8g7 c8d7,1564,en ga
Azwi3,r6k/1p4p1/1p5p/7r/3R1p1q/3P3b/PPPB1PP1/RN1Q2K1 w - - 0 23,d4f4 h3g4 f2f3 h4h1 g1f2 h1d1,1549,sp
JRm6K,r2r1nk1/pp2Q1pp/4p1b1/2ppq3/8/2PBPR2/PP1N2PP/5RK1 b - - 3 19,g6d3 e7f7 g8h8 f7f8 d8f8 f3f8 a8f8 f1f8,1535,al gr mt
Cjxhf,k7/P3R3/8/5K2/6P1/4pp2/5r2/8 w - - 0 53,f5f4 e3e2 e7e8 a8a7 g4g5 f2f1,1510,en ve
4eytZ,1r2r1k1/p1p2ppp/5q2/2bB4/8/P2QB3/1P2nPPP/R4R1K b - - 4 18,c5e3 f2e3 e2g3 h2g3,1580,ge
CgbNy,2kr1b1r/1pq1p3/p3R2p/2p1n1p1/2N3n1/2P2N2/PP3PPP/R1BQ2K1 w - - 3 15,d1e2 e5f3 e2f3 c7h2 g1f1 h2h1 f1e2 h1d1,1503,ab mt
I9F2R,8/1p1Qn1kp/5pp1/2p1q3/1pPpP3/3P2PB/r1P4P/5RK1 b - - 1 25,a2c2 h3e6 g7h6 d7e7,1560,en fe
Ca4UN,3r2k1/5p2/p1qp1Rr1/2p1n3/7P/2PP3P/1P1Q2N1/4R1K1 w - - 3 30,f6f2 e5f3 f2f3 c6f3,1561,ga
2iGBF,N6r/pp1kppbp/3p2p1/3P4/8/8/PP1K1PPP/2R4R w - - 1 18,a8c7 g7h6 d2d3 h6c1 h1c1 h8c8 c1c4 c8c7,1569,en sp
1hMUP,Qn2r1k1/p4ppp/1b1p1q2/8/8/2N2N2/PP3nPP/R1B2RK1 w - - 0 15,f1f2 e8e1 f3e1 f6f2 g1h1 f2e1,1503,fe ga gr mt
1I5xF,8/8/7K/2k3p1/8/7P/8/8 b - - 0 54,c5d5 h6g5 d5e6 g5g6 e6e7 g6g7,1507,en ve
MXUCa,rnbqk2r/pppp2pp/4p3/5p2/1b1Pn3/1P3NP1/P1P1PPBP/RNBQK2R w KQkq - 2 6,b1d2 e4c3 e1g1 c3d1,1513,ge
CNjTR,q4r1k/5p1p/1p1NpP2/1P1n4/8/P4QP1/6KP/2R5 w - - 1 35,f3h5 d5f4 g2f2 f4h5,1576,ab en
5vINv,4q2k/1p4p1/2p2p1p/p2b1P2/3Prn1N/P3p2P/1PQ3P1/4RRK1 b - - 7 36,e4d4 f1f4 d4f4 h4g6 h8h7 g6f4,1540,al ga op
LSfZw,r1b2rk1/5pbp/p3p1p1/1p2N3/4pB2/2Q3P1/PP3PBP/3qR1K1 b - - 1 17,d1d5 g2e4 d5d6 e4a8,1578,sp
1sreU,5rk1/p3r1pp/4N3/3pQ3/4n3/1R2P3/P1q3PP/4R1K1 w - - 0 26,b3b8 c2f2 g1h1 f2e1,1547,ga gr mt
7LPRS,8/p7/5k2/6R1/r4P2/4K1p1/8/8 w - - 0 56,g5g3 a4a3 e3f2 a3g3 f2g3 a7a5,1580,en ve
CkyMA,r2q1rk1/1bppbppp/p1n2n2/1p6/3pP3/1BN2N1P/PPP2PP1/R1BQ1RK1 w - - 0 10,f3d4 c6d4 d1d4 c7c5 d4d3 c5c4 b3c4 b5c4,1556,ga ge
E8CFG,2R1N1k1/p4p1p/r4p1n/8/4P3/3K3P/8/8 b - - 3 34,f6f5 e8c7 g8g7 c7a6,1503,ab en
99FT2,1b4k1/7r/p7/1p1PP1qp/P2Q1Rp1/8/1B5P/6K1 w - - 0 38,d5d6 b8a7 d4a7 h7a7,1519,en fe
4DA0c,rn2k2r/1b1pbpp1/p3p3/1p2q3/3NP3/P2BBPp1/1PP1N1P1/2RQ1RK1 w kq - 2 16,e3f4 h8h1 g1h1 e5h5 h1g1 h5h2,1548,al mt op
AwdG5,r2n4/2k2pQ1/3Np3/2q1P3/1pP2P2/8/PP4P1/R3K3 w Q - 4 31,g7g5 c5g1 e1e2 g1a1,1596,en sp
4TNhX,2r3k1/5ppp/b1QR1n2/p7/4PPq1/1PN4P/P5B1/6K1 b - - 0 24,g4f4 c6c8 a6c8 d6d8 f6e8 d8e8,1598,ga gr mt op
Kh6kC,2b5/6p1/P1k2p2/2Pp4/3P1KP1/4P2P/8/8 b - - 2 45,c8a6 f4f5 a6d3 f5e6 d3f1 h3h4,1568,en ve
33nlP,2r1qrk1/pb3ppp/1p2pb2/3p4/1P1N4/P2BP3/2PQ1PPP/R3R1K1 b - - 2 17,e8a4 d3b5 f6d4 b5a4,1515,ge
BrNnm,5r1k/5pp1/1qN4p/5Q2/2R5/6PP/2R2P1K/r7 w - - 9 36,c4c5 b6b1 c2c1 b1f5 c5f5 a1c1,1566,ab
4m82u,6k1/2p3pp/8/Q1Pq4/5r2/P7/2B4P/3KR3 w - - 0 36,a5d2 f4d4 d2d4 d5d4,1544,en fe
Hy6WT,8/p5pk/6qp/3Q4/3P1p2/2P1rP1P/PP1Kn1P1/4R1R1 w - - 5 31,e1e2 g6d3 d2c1 e3e2 d5e4 e2e4,1561,al en
5kKL1,7k/8/PQ3pp1/2p4p/6K1/5PP1/7P/5q2 w - - 0 52,g4h4 g6g5 h4h5 f1h3 h5g6 h3h7 g6f6 h7h6 f6e5 h6b6,1521,en op sp
5vKS3,2kr4/pp6/2p2NQp/2b3p1/2P1Pq2/8/PPP4P/2K2R2 w - - 2 24,f1f4 c5e3 c1b1 d8d1,1515,en ga gr mt
67w5b,8/p4P2/2R1K2p/5rk1/8/4P3/8/8 b - - 0 55,f5f6 e6e7 f6c6 f7f8q,1536,en ve
0i9TZ,r1b1k1nr/pp1n1ppp/3Qp3/2B5/2P5/8/PP2BPqP/2KR2NR b kq - 0 11,g2h1 e2f3 h1g1 d1g1,1596,ge
CpqjS,8/p3kpb1/1qPp2pp/2r5/2P1p3/PP4nP/5PP1/R1BQ1RK1 w - - 1 22,f2g3 c5d5 g1h2 d5d1 f1d1 g7a1,1578,ab
KhboR,4r1k1/p5pp/1p6/6q1/1P1Q3n/R4p1P/PP1K1P2/R7 w - - 2 28,a3e3 e8d8 d4d8 g5d8,1583,en fe
KGxGz,r4b1r/pp2qppp/5n2/1Bkp4/3p1P2/2NP3P/PPP2QP1/R3K2R w KQ - 3 16,e1d2 e7e3 f2e3 d4e3 d2e3 d5d4,1592,al
5Nd2g,r2qk2r/ppp2pp1/3pbn1p/8/2B1P2B/2Q5/PPP2PPP/2KR3R b kq - 3 11,f6e4 c3g7 d8h4 g7h8 e8e7 h8a8,1558,sp
HxqFf,3r3k/1p3Npp/8/p1pQn1P1/q1Pp4/3P1R1P/8/6K1 b - - 2 28,e5f7 d5d8 f7d8 f3f8,1550,en gr mt op
MacqA,r7/3n2pp/Br1k1p2/Rp6/1Pp1P3/2P2P1P/1P1p1PK1/R7 b - - 0 32,a8a6 a5a6 b6a6 a1a6 d6e7 a6a1,1584,en ve
4fYeW,r2q1rk1/p1b2ppp/8/1p2Pb2/3N4/1P1Pn2P/PB2B1P1/R1Q2RK1 b - - 2 19,e3f1 d4f5 f1g3 f5g3,1526,ge
3pKdd,r1b2rk1/ppp2ppp/2np2q1/8/2B1P3/2Q2N1P/PP3PP1/3RR1K1 b - - 2 14,c8h3 f3h4 g6g4 c3h3 g4h3 g2h3,1529,ab
8Vbsj,rn1q2k1/1p3rp1/p1p1Q3/8/3p1NP1/8/PP3P2/R3K2R b KQ - 1 21,d8e7 h1h8 g8h8 f4g6 h8h7 g6e7 f7e7 e6e7,1582,al fe ga op
2XhNk,r1bq1bnr/pppp1k1p/6p1/3Q4/3pP3/8/PPPP1PPP/RNB1K2R b KQ - 1 7,f7f6 d5d4 f6f7 d4h8,1534,sp
M73DW,6k1/4p1b1/pP1pR1p1/3P1r2/8/6Q1/6PP/1r4K1 w - - 1 33,e6e1 g7d4 g1h1 f5f1 e1f1 b1f1,1548,en fe gr mt
8Y7yp,5k2/4P3/1p3P2/5K2/6N1/p1P3P1/4r3/8 b - - 0 46,e2e7 f6e7 f8e7 g4e3 a3a2 e3c2,1566,en ve
7wMbK,r3kb1r/1p3ppp/p1p1p3/3pNq2/nP1P4/P3B1P1/2PQPPKP/R4R2 b kq - 8 17,f8d6 g3g4 f5f6 e3g5 d6e5 g5f6,1556,ge
DVfqC,r1q1r1k1/1p2bppp/p1n1b3/8/5B2/1NP2B2/PP2Q1PP/3R1RK1 w - - 5 21,f1e1 e6b3 a2b3 e7c5 g1h1 e8e2,1560,ab
7VIYg,3r4/pp2kp2/4pq2/8/2P3P1/4PP2/P3K1Pr/1R2QR2 w - - 11 31,e2f2 f6h4 f2e2 h2g2 f1f2 g2f2 e1f2 d8d2 e2d2 h4f2,1509,al en
CySYJ,3r1b1r/pp3ppp/1kbp1n2/2p2B2/2P2B2/1R4P1/PP5P/3R2K1 b - - 13 19,b6a5 f4d2 a5a6 b3a3 c6a4 a3a4 a6b6 d2a5 b6c6 a5d8,1580,sp
6zQlz,1k3rr1/pp1Q4/7q/3p4/P6P/1P4P1/5b2/2R2R1K b - - 2 33,g8g3 d7c7 b8a8 c7c8 f8c8 c1c8,1594,gr mt op
9nEnO,3r2k1/r4p1p/p6p/1p1Nn3/6bP/1B6/PPPK2P1/R6R w - - 5 22,a1e1 e5c4 b3c4 b5c4 e1e8 d8e8 d5f6 g8f8,1568,fe ve
2qJbz,r1bqkb1r/1ppn1ppp/p3pn2/4N1B1/2pP4/4P3/PP3PPP/RN1QKB1R b KQkq - 1 7,b7b5 e5c6 c8b7 c6d8,1556,ge
FvH3p,2r3k1/3R1pbp/p1n3p1/1p6/2P2B2/PP2PNP1/2K2P1P/8 w - - 0 24,c4b5 c6e5 c2b1 e5d7,1522,ab en
2ErQl,2r2rk1/bp3ppp/p2N4/4p3/1P3n2/PbNB2qP/1B1R1PP1/2R1Q1K1 w - - 1 21,d3f1 f4h3 g1h1 h3f2 d2f2 a7f2,1582,al fe
DS0vc,4r3/5pk1/6p1/2P1pqP1/5P2/4Q3/1P6/1K2R3 w - - 1 39,e3e4 e5f4 e4f5 e8e1 b1c2 g6f5,1573,ab en fe op sp
M2nQF,4Rrk1/pppQ2pp/8/6q1/2P2p2/8/PP3PPP/6K1 b - - 10 26,f4f3 d7e6 g8h8 e8f8,1590,al en gr mt
CsHLX,r1b4k/p2n2pp/1ppq4/8/2QP4/6P1/PP4BP/R1B3K1 w - - 2 18,c4c6 d6d4 c1e3 d4e3 g1h1 a8b8,1520,ve
3SWXp,r4rk1/pQpqbppp/3p4/8/2b1P3/2N1B3/PPP2PPP/R4RK1 w - - 3 13,f1e1 f8b8 b7a8 b8a8,1588,ge
9muU6,1rb3k1/ppN2ppp/3r1b2/4p3/2B1P3/8/PP3PPP/R3R1K1 w - - 1 15,a1d1 d6c6 c7d5 c6c4 d5f6 g7f6,1587,ga
95KGe,3k3r/R4ppp/4p3/8/8/1P4P1/2pb1P1P/5RK1 b - - 0 25,c2c1q f1c1 d2c1 a7a8 d8e7 a8h8,1524,en sp
BHxmS,4r1k1/p2q2pp/1pp2p2/2PpN3/PP1Pn3/6Q1/5PPP/4RK2 w - - 1 26,e5d7 e4d2 f1g1 e8e1,1540,ab al en gr mt
Eb3j4,2rq4/pp2p3/4Pnkp/4Q3/6r1/BP1pP1PP/P2P2BK/5R2 w - - 1 23,h3g4 f6g4 h2h3 g4e5 g2e4 g6g7,1509,ga ve
CFn8W,r1b1k1nr/1p3ppp/1p1p4/n3p3/2p1P3/2PP1B1P/PP3PP1/RN2K1NR w KQkq - 0 13,b2b4 a5b3 a2b3 a8a1,1526,ab fe ge
MmEkp,r7/P6r/R1NK4/6p1/8/4P3/5k1P/8 w - - 0 53,c6e7 h7h6 d6e5 h6a6,1588,en sp
5w0r5,r4r2/pp2R3/1kb1p2p/3pN1pQ/3P4/2P3P1/Pq4PP/RN4K1 w - - 1 20,h5d1 b2f2 g1h1 f2f1 d1f1 f8f1,1510,gr mt
LTm2s,8/8/1K2k2p/6p1/3PP3/6p1/6P1/8 w - - 0 44,d4d5 e6d6 b6b5 h6h5 b5c4 h5h4 c4d4 h4h3 g2h3 g3g2,1561,en ve
MbbcL,Q5nr/p1qbkppp/3b4/2n5/2Pp4/5N2/PP2PPPP/R1B1KB1R w KQ - 1 11,c1d2 d7c6 a8c6 c7c6,1538,ge
9b7xw,8/ppp1k1p1/2n3p1/4rp2/P4KP1/2P1pP1P/B1P5/4R3 w - - 3 27,e1e3 g6g5 f4g5 e5e3,1569,al en
FPA9N,3r2k1/p6p/1p1p4/2p1qp2/2P3PP/P2QPb2/1P6/2KR3R w - - 0 24,d3f5 e5e3 c1b1 f3e4 b1a1 e4f5,1509,en ga
CwAqZ,2r5/p4pk1/4pqp1/3p1P1R/3P3P/2P1Q1RK/P1r5/8 b - - 0 34,e6f5 e3h6 g7g8 h6h7 g8f8 h7h8 f6h8 h5h8 f8g7 h8c8,1552,en fe sp
E9yLA,2k5/pp2b3/2np1p2/2p1pN1r/4P3/2PP2rq/PP2QRP1/R1B3K1 w - - 2 27,f5g3 h3h2 g1f1 h2h1 g3h1 h5h1,1529,ga gr mt op
DdDMh,6k1/p7/3N2p1/2p4p/3p1r1K/BP1P4/P1P5/8 w - - 2 39,h4g5 f4g4 g5f6 h5h4,1503,en ve
8BJUc,r1b2rk1/pp3ppp/2n2n2/2bp4/5B2/1R2PN2/q2NBPPP/2Q2RK1 b - - 1 13,c5b6 b3a3 a2a3 c1a3,1511,ge
HZHRy,8/pq4kp/1p1bnpp1/2p5/2P4P/1PQ5/P4BKP/4R3 w - - 2 36,g2g1 e6f4 c3g3 f4e2 e1e2 d6g3,1563,ab en
FUbeg,1k1r4/pp4q1/3p3r/3Rn2p/B1p1P1pP/2P1QpP1/P4P1K/3R4 b - - 1 26,a7a6 d5e5 g7e5 e3h6,1596,al
MKN1o,1r6/1Pk4p/7R/8/2r1pp2/3p4/1R1K1P1P/8 b - - 4 49,b8b7 h6h7 c7d6 h7b7,1551,al en sp
17LkO,r5k1/5r1p/p3b3/3p2p1/1p4P1/1B5R/PPP2q1Q/1K5R w - - 2 29,h3h7 f2f1 h1f1 f7f1,1514,gr mt op
5UOLv,8/8/pkp5/8/1PK5/1P6/8/8 b - - 14 64,a6a5 b4a5 b6a5 c4c5 a5a6 c5c6 a6a5 c6c5,1537,en ve
GkyLz,r3r1k1/2p2pbp/1p4p1/p3P3/2Q2P2/1N4P1/q1P3KP/1R2R3 b - - 2 25,a8c8 b1a1 a2b2 e1b1 g7e5 b1b2,1505,ge
KxKH5,r4rk1/1p1bnppp/p1n1p3/4P3/P1N5/2qB1Q2/2N2PPP/R4RK1 b - - 0 17,c6e5 d3h7 g8h7 f3c3,1598,ab
JZ0Q1,2r4k/7p/p2R4/6P1/6RP/1PP1K3/2r5/8 w - - 3 38,e3d4 c2d2 d4e5 c8e8 d6e6 d2e2,1520,en fe
E83Nf,3r2k1/1p4pp/p1q1pr2/4Q3/4P3/1BP4P/P1P3P1/4R2K b - - 0 23,c6d6 e5d6 d8d6 e4e5 f6f1 e1f1,1555,en ga
1S4se,r7/1k2Bp1R/3n4/2r1p3/1pp3P1/7P/PPB2P2/1K6 b - - 3 37,c5d5 e7d6 d5d6 c2e4 b7b6 e4a8,1573,en fe sp
81dWr,r4r1k/2pn2pp/4Q3/p3R3/2Bq4/8/1P1B1PPP/RN4K1 w - - 5 28,d2c3 d4f2 g1h1 f2f1 c4f1 f8f1,1508,gr mt op
FbZxG,8/2r1k1pp/8/3p4/1P2p3/R1PpKPP1/7P/8 b - - 0 44,c7b7 f3e4 d5e4 e3e4 d3d2 a3a1,1589,en ve
CXkcA,r2qr1k1/1ppb1pb1/p3p2p/n5p1/2BPQ3/2P1PNB1/P4PPP/3R1RK1 w - - 4 17,c4d3 f7f5 e4e5 g7e5,1561,ge
C23sG,6r1/2p4k/p3R3/3p1Pq1/3Q4/2P3rP/PP4PK/6R1 w - - 3 35,d4d5 g3h3 g2h3 g5g1,1566,ab en mt
IkB1I,r3r2Q/2q1k1p1/2p4b/pp6/3P4/2PB4/PP3P2/1K2R3 b - - 6 27,e7d7 d3f5 d7d6 e1e8 a8e8 h8e8,1576,al
1FuDD,r3kbnr/3q1ppb/p3p2p/2pNP3/Q4NPP/4B3/PPP2P2/2KR3R b kq - 0 15,d7a4 d5c7 e8e7 e3c5,1539,ga mt
DfWcY,r2qk2r/pp1bppbp/2np1np1/8/3NPP2/2N1BQ2/PPP3PP/R3KB1R w KQkq - 3 9,e1c1 d7g4 f3g3 g4d1 d4c6 b7c6,1537,sp
3IlrV,4r1k1/p1pr1p2/5Q1p/6p1/2B3b1/4q1B1/PPP3PP/R1K2R2 w - - 13 22,c1b1 e3e1 f1e1 e8e1 g3e1 d7d1,1585,gr mt op
3fgrb,r5k1/1p4pp/2pBP3/p1P4Q/4P3/P5P1/6KP/2q5 b - - 0 32,c1a3 h5f7 g8h8 e6e7 a3b2 g2h3,1550,en ve
JOY4e,r1b2rk1/pp3ppp/4pn2/2p5/1bPP3q/1P1QBB2/P3KPPP/R5NR b - - 1 14,c5d4 g2g3 e6e5 g3h4,1504,ge
JgkLG,r1b2r1k/p4ppB/4p3/2pp4/8/P1q4Q/2P1KPPP/R6R b - - 1 17,c8a6 h7d3 h8g8 h3h7,1550,ab mt
Lk5BW,5rk1/Q4ppp/1p6/7P/6P1/1B2q3/PPP2r2/1K1R4 b - - 2 30,f2g2 a7f7 f8f7 d1d8 e3e8 d8e8,1549,en fe mt op
5Pe5A,2r2k2/2q2ppQ/4p2p/3nP3/2pP2RP/1p4P1/5PBK/r7 b - - 1 27,f7f5 h7h8 f8e7 g4g7,1585,al mt
DJRwQ,4rrk1/ppqR1p1p/5bpP/2p1N3/4QB2/8/PPP2PP1/2K5 b - - 4 20,c7d7 e5d7 f6b2 c1b2 e8e4 d7f6 g8h8 f6e4,1518,ga
3XhhH,r1b2rk1/4ppbp/2p3p1/p2q4/8/3BQ3/PPPB1PPP/R4RK1 b - - 3 13,c6c5 d3e4 d5d7 e4a8,1510,sp
F0v0P,3r1rk1/p5pp/2p1R3/8/8/4Q3/PPq2PPP/R5K1 w - - 0 22,e3b3 c2f2 g1h1 f2f1 a1f1 f8f1,1555,en gr mt op
JKd02,r1b1k2r/ppp2ppp/4qn2/8/3B4/P3pP2/1PP1B1PP/R2QR1K1 w kq - 4 15,d4e3 e6e3 g1h1 e8g8,1506,ve
2Pixe,r4k2/ppp2p2/3p1n2/2b3p1/3p4/1P1P1P1r/PBPN4/R4RK1 b - - 1 19,h3g3 g1h2 g3g4 f3g4,1548,ge ve
4LRKq,2kr3r/pbp1q3/1p1p1B1p/1P4p1/P1N2p2/4pP2/2Q3PP/2R2R1K b - - 0 25,e7f6 c4b6 a7b6 c2c7,1568,ab fe mt
7qgdL,4r3/pp5p/2p2bp1/1PPk1p2/P2P1P2/4B3/5KPP/R7 w - - 3 26,f2f3 e8e3 f3e3 f6d4 e3e2 d4a1,1514,al en ga
8YOy5,r1b3k1/5ppp/p1q1pB2/8/3P4/5N2/2B2PPP/1R2R1K1 b - - 0 20,g7f6 c2e4 c6d6 e4a8,1596,sp
3qYty,5r1k/5q1P/3Q2pP/3p4/8/8/PPP1b3/2K3R1 w - - 1 40,d6g6 f7f4 c1b1 f4f1 g1f1 f8f1,1524,en gr mt op
071ju,r2qkbnr/1pp3pp/p1n5/3pp3/5B2/1QP1PP2/PP3P1P/RN2KB1R w KQkq - 0 9,b3b7 c6a5 b7a8 d8a8,1572,ge
6JZZS,r2r2k1/p4B2/8/3Q3p/5q1P/1P3P2/P1P2b2/1K1R3R b - - 0 23,f4f7 d5g5 g8h7 d1d8 a8d8 g5d8,1534,ab
LnvPD,5rk1/p7/3p1q1p/2p1p1p1/1pPbR3/3P2PP/PP2BrPK/3Q1R2 w - - 6 25,e2f3 f6f3 d1f3 f8f3 f1f2 f3f2,1585,fe
4crtd,4R3/ppp3pk/3p3p/3n2q1/3P1r1n/5P2/PP1Q1PBP/6RK w - - 2 26,g2h3 g5g1 h1g1 h4f3 g1h1 f3d2,1506,al ga op
7gfDH,8/1R6/3rkpK1/4p3/r3B3/5P2/7P/8 b - - 1 43,d6d2 e4f5 e6d5 b7d7 d5c5 d7d2,1587,en sp
GKLr2,r5k1/5pbp/3p2p1/2pPq2n/1p2P3/1P3N1N/2Q1RPPP/6K1 w - - 5 26,f3e5 a8a1 c2c1 a1c1 e2e1 c1e1,1518,gr mt
3ZR4z,8/1p5p/p1p3p1/P1P1k3/1Pn1P3/3K3P/5N2/8 b - - 4 40,c4b2 d3c3 b2d1 f2d1,1564,en ve
BEEZq,4rr2/pp4k1/2pp2p1/6Np/5P1P/1P3QP1/P1PK4/q2R4 b - - 2 29,a1a2 f3c3 f8f6 d1a1 a2a1 c3a1,1576,en ge
9nLZX,2b1r1k1/p1p2pp1/1p4qp/8/2rbNP2/5Q1P/PPPB2P1/3RR2K b - - 14 26,c8b7 e4f6 d4f6 e1e8,1511,ab
6Mj36,r1b2rk1/pp3qb1/2p5/2Pp1Pp1/PP2PP1p/8/2Q2PKR/1B5R b - - 0 30,d5e4 b1a2 c8f5 a2f7,1565,fe
88Ys9,1rbqk3/2pn1p1p/ppB1pnr1/6B1/3Pp2Q/P1P5/2P2PPP/R3K1NR w KQ - 2 13,c6e4 g6g5 h4g5 f6e4,1546,al
GGDwm,r5k1/p1p2Rpp/1pb3q1/8/6PQ/P1B4P/1P6/4R1K1 b - - 0 30,g6f7 e1e7 f7g6 e7g7 g6g7 c3g7,1517,en ga
D0V9q,r2q1bnr/ppp1k3/2b4p/4ppNB/3p3Q/P2P4/1PP2PPP/R1B1K2R b KQ - 0 13,h6g5 c1g5 e7d7 g5d8,1537,sp
LIMbt,1r5k/1B1b2pp/5q2/2Q2p2/5P2/P5P1/7P/4R1K1 b - - 0 29,b8b7 c5c8 d7c8 e1e8 f6f8 e8f8,1501,en ga gr mt op
6AwRV,8/4r3/3k4/2p1N1P1/2P2K2/5P2/8/8 w - - 1 61,g5g6 e7e5 g6g7 e5e8 f4f5 d6e7,1513,en ve
7yJaQ,rn4k1/pp4pp/2p2p2/3p1n2/3P1N2/1B1P4/PP3PPP/4R1K1 b - - 0 20,g8f7 f4d5 c6d5 b3d5 f7f8 d5b7 b8d7 b7a8,1525,en ge
1rjbV,r5k1/5pp1/4p2p/2Np4/1r1P4/pNq1P1P1/Q4PP1/R5K1 b - - 3 29,c3b2 a2b2 a3b2 a1a8 g8h7 b3d2 b2b1q d2b1,1543,ab
C5cxX,r1b1n1k1/1p3ppp/p1p5/4p3/N3P3/8/PPB2PPP/3R3K b - - 1 28,a8b8 d1d8 g8f8 a4b6 f8e7 d8c8 b8c8 b6c8 e7d7 c8b6,1570,en fe
KcjLT,6k1/p3rp2/5q1p/2pR4/Q3n3/P3b1BP/1P2n1PK/5R2 w - - 0 31,f1f6 e3g1 h2h1 e4g3,1511,al mt
G26zw,5r2/pk4p1/p3p3/2P4r/3Pp1p1/P7/1P1R1PP1/5RK1 w - - 0 26,f1c1 f8h8 g1f1 h5h1 f1e2 h1c1,1560,en sp
H4HUB,k6r/3n4/5p2/2pppQ2/pq4P1/4P1B1/PPR2P2/1K6 w - - 0 35,f5d7 h8h1 c2c1 b4e4 b1a1 h1c1,1530,al en fe gr mt
KOpM9,8/8/p5p1/3kp3/3r2P1/1P1pK2P/P7/2R5 w - - 4 48,c1c4 d4c4 b3c4 d5c4 h3h4 c4c3,1557,en ve
CNSqa,rn1q1rk1/pp2bppp/5n2/2pP4/2B3b1/2NQ1N2/PP3PPP/R1B2RK1 b - - 4 10,b8d7 d5d6 e7d6 d3d6 g4f3 g2f3,1554,ge
GIaGV,2r2rk1/p3b1pp/1p2pp2/8/2p2PN1/5P2/PPPqp1QP/6RK b - - 3 24,e2e1q g4h6 g8h8 g2g7,1528,ab fe mt
7Wq9w,r7/5k1b/p6R/1p1p1p2/3N4/1KP2B2/PP3r2/8 b - - 1 37,h7g6 f3d5 f7g7 h6g6 g7g6 d5a8,1553,en ga
H77ye,r5k1/p4ppp/7r/8/2N2P2/2P2b2/PP3P1P/R3RK2 w - - 5 21,e1e3 h6h2 e3f3 h2h1 f1g2 h1a1,1544,en op sp
FnR2E,r5k1/1Q3ppp/1n2pn2/1q6/8/3P2P1/1P3P1P/2R2RK1 b - - 2 22,f6d5 b7a8 b6a8 c1c8 b5e8 c8e8,1524,ga gr mt op
LJmjP,rnb1kbnr/pppp1p2/4p3/8/3N2pq/3BP1P1/PPPP3P/RNBQK2R b KQkq - 0 7,h4g3 h2g3 h8h1 d3f1,1568,ve
C7kdK,r3k1nr/3qbppp/p3p3/8/3pN1Q1/8/PPP2PPP/R1B2RK1 b kq - 1 13,f7f5 g4g7 f5e4 g7h8,1545,fe ge
Im0Lw,2r1kb1r/2qp1pp1/1n2p3/1BB1n2p/1p2PP2/5N1P/PP4P1/R1Q2RK1 w k - 0 22,c5b6 c7b6 g1h1 c8c1,1527,ab ga
DM2sG,r1bq1rk1/pp3ppp/2n1pb2/3p4/5P2/2NBBR2/PPP3PP/R2Q2K1 b - - 3 13,d5d4 d3h7 g8h7 f3h3 h7g8 d1h5,1591,al op
KaM6j,R7/8/1K1k4/8/8/1r6/8/8 w - - 11 61,b6a7 d6c7 a7a6 b3a3 a6b5 a3a8,1544,en sp
A7m6S,r5k1/p2nBppp/2q1p3/2P2b2/PQ6/4P3/5PPP/3R2K1 b - - 4 24,a8b8 b4b8 d7b8 d1d8 c6e8 d8e8,1555,ga gr mt op
DdTUv,8/8/3p2K1/3k1p2/4p3/6P1/5P1P/8 b - - 0 48,d5e5 h2h4 f5f4 g3f4 e5f4 h4h5,1584,en ve
CFn0i,8/2k5/1p2r2p/1Pb3p1/2P1Rp2/PK1P1P1P/6P1/8 b - - 0 43,c7d6 d3d4 c5d4 e4d4,1530,en ge
FGAjk,r2qkb1r/1b3ppp/p3p3/2nn4/1p1N1NP1/4BP2/PPP2Q1P/1K1R1B1R w kq - 2 16,d4b3 d5c3 b2c3 d8d1,1527,ab
IOlLL,2br1r1k/6pp/1P6/4Np1q/4n3/2P4P/PPQ2PPB/R3R2K w - - 1 27,a1d1 d8d1 e1d1 h5d1 c2d1 e4f2 h1g1 f2d1,1556,al ga op
LE0BR,3rk1r1/1p3p2/1q1npQ1p/6p1/1P1p4/3B1PB1/5P1P/2R3K1 b - - 0 28,g8f8 g3d6 d8d6 c1c8 e8d7 c8f8,1569,al sp
4bndB,3r2k1/pp3ppp/2p2n2/6Q1/5P2/2P5/PPBqr1PP/2R2R1K w - - 7 25,f1d1 d2d1 c1d1 d8d1 c2d1 e2e1,1587,gr mt op
Cv1Ah,2k3r1/pp6/2p1p2p/2P5/5p2/1B3QPP/Pq1r2P1/5RK1 b - - 0 26,f4g3 b3e6 c8d8 e6g8 b2d4 g1h1,1524,en ga ve
2qnfz,2kr1r2/1p3p1p/p1npb1p1/q3p1P1/P1PpP3/1P1P1Q1B/7P/RRBK4 b - - 8 24,a5c3 c1d2 c3a1 b1a1,1503,ge
CfCES,2rr2k1/p4pp1/4p2p/2p5/2Pbq3/1P2N1P1/P3QP1P/3RR1K1 w - - 4 28,e3c2 e4e2 e1e2 d4f2 g1f2 d8d1,1580,ab
DRNdf,5rk1/1pQ2ppp/2p5/p7/P1B1n3/4P3/5qPP/3R3K b - - 7 28,f2e3 c7f7 f8f7 d1d8,1526,en fe mt op
MAXbB,2kr3r/Qp1b4/p1pp3p/4q1b1/8/1BN1pR1P/PPP3P1/4R1K1 b - - 1 24,h8f8 f3f8 d8f8 a7a8 c8c7 a8f8,1552,sp
GshLr,8/1r3Q1p/pq4pk/3P4/2Pn4/P7/B4PPP/4R1K1 w - - 0 30,e1e7 b6b1 a2b1 b7b1 e7e1 b1e1,1539,en gr mt op
HxxI4,2rB4/2Pk4/8/4K3/3P4/8/8/8 b - - 2 58,c8c7 d8c7 d7c7 e5e6,1546,en ve
GKpSZ,3r1r1k/pQp1n1pp/3b2q1/4p3/4Pp2/P2P1N1P/1PP2BPK/R4R2 w - - 1 21,b7a7 d8a8 a7b7 f8b8 b7a8 b8a8,1599,ge
EXxOh,rn1qkb1r/pp3ppp/4bn2/3Np1B1/2PpP3/5N2/PP3PPP/R2QKB1R b KQkq e3 0 9,d4e3 d5f6 g7f6 d1d8 e8d8 g5f6,1526,ab al
CslpE,r4rk1/pp1q1pb1/2np1npp/2p1p3/4PP1P/1BPP2Q1/PP5P/RNB3RK b - - 0 17,f6h5 g3g6 g8h8 g6h5,1574,fe
0hr7C,4r1k1/6p1/p1R4p/P1n1pp2/5P2/4KB1P/1r4P1/4R3 w - - 0 33,c6c5 e5f4 e3f4 e8e1,1578,ab en sp
GIqVI,4r1k1/5ppp/4p3/2qpP3/4n3/3RBQ2/r4bPP/5R1K b - - 5 29,f2e3 f3f7 g8h8 f7e8 c5f8 f1f8,1571,ga gr mt
Ggdi0,1K6/3k4/4p1p1/3p1pP1/3P1P2/4P3/8/8 b - - 11 56,d7d6 b8c8 d6c6 c8d8,1582,en ve
AaBvN,r2r2k1/1pp2ppp/1q2bn2/p1p1b3/1P2P3/P1PB1P2/2Q1N1PP/1RB2R1K w - - 0 17,f3f4 c5c4 d3c4 e6c4,1526,ge
7b4U3,rn3rk1/ppp1nppp/1b1p2q1/8/2BPPB1N/2P4b/PP2Q1P1/RN3RK1 b - - 2 11,h3g4 h4g6 g4e2 g6e7,1501,fe
LVr47,2kr3r/bpp2pp1/2n5/PQP4p/P7/4P1Pq/5P2/1RB2RK1 b - - 1 21,h5h4 b5b7 c8d7 f1d1 d7e7 b7c7,1574,al ga
7biPE,r1b2r2/1p1n1pk1/pq3n2/3Np3/3P3R/4PPP1/PPQ2P2/R3KB2 b Q - 0 18,f6d5 c2h7 g7f6 h4h6 f6e7 h6b6,1521,sp
L7kyV,4r1k1/5p1p/p4bp1/1p1P4/3q4/PB3Q2/1P2rPPP/1R3RK1 w - - 4 28,f1d1 d4d1 b1d1 e2e1 d1e1 e8e1,1527,gr mt op
FseZE,8/kpp2Q2/8/p1q5/6P1/2P5/1P2K3/8 b - - 0 37,a5a4 f7f2 c5f2 e2f2 a7b6 g4g5,1538,en ve
08Lcw,4b3/1pb3p1/p1p1p2p/2PpP1k1/PP1Pp3/4P3/4B1PP/4B1K1 b - - 5 25,e8h5 h2h4 g5g6 g2g4 h5g4 e2g4,1510,en ge
8ZQ7T,5rk1/pp2qpbp/6p1/2rBPp2/5P2/3Q2P1/PP5P/R1R4K b - - 0 23,f8d8 c1c5 e7c5 d5f7 g8f7 d3d8 c5c6 h1g1,1509,ab
I1aGF,r3r1k1/pp4p1/6Qp/3qNp2/b1pPnP1B/P1P5/6PP/2R2R1K b - - 11 27,e4d6 h4f6 e8e7 f6e7,1562,fe
CFDzE,4kr2/p3p3/6p1/2N1n3/1p1q2p1/3P4/PP3P1Q/1KR5 b - - 5 30,e5d3 h2b8 e8f7 b8f8 f7f8 c5e6 f8f7 e6d4,1533,al en ga op
9qQ5M,7r/7P/4K1k1/8/8/8/5R2/8 b - - 4 67,g6h7 e6f7 h7h6 f2h2 h6g5 h2h8,1580,en sp
BTpqi,2b1r2k/5Q1p/p1q1nRpB/1pp5/3pP2P/PP1P4/2P3P1/6K1 b - - 3 39,c6d7 h6g7 e6g7 f7f8 e8f8 f6f8,1589,gr mt op
56MLI,r2q1r2/1pp3bk/3p2p1/2nPp2p/p1P1B1P1/P1N1Q2P/1P3P2/2KR3R w - - 0 19,g4h5 g7h6 e4g6 h7g7 e3h6 g7h6,1510,fe ve
GuMVg,r3k2r/1p1qbp2/p1npbn1p/4p1p1/4P3/PNNB1Q2/1PPB1PPP/R4RK1 w kq - 1 13,d2e3 e6g4 f3g3 f6h5 g3g4 d7g4,1577,ge
8MgZA,8/6p1/1B1k1pKp/2p4P/3bQ1P1/8/1p6/8 w - - 3 50,g6g7 f6f5 e4d4 c5d4 b6d4 b2b1q,1579,ab en
3ZRPK,3k4/7p/2p3r1/3b4/3p1Qp1/4N1Pq/PP3P1P/R4RK1 w - - 1 34,f4d4 h3h2 g1h2 g6h6 h2g1 h6h1,1502,al mt op
DD3ZI,5r1k/pp3p2/2p2p1p/5N2/5RP1/4Q2P/PPP1KPB1/3r2q1 w - - 3 34,f4e4 d1e1 e2f3 e1e3,1590,sp
6sbFs,2r3k1/p4ppp/b1Q1p3/8/2p2P2/2N5/PqP3PP/3R3K b - - 0 20,b2c3 c6c8 a6c8 d1d8,1561,en gr mt op
L3110,r1b1k1nr/ppp2ppp/8/3Pp3/1bBnP2q/8/PPQB1PPP/RN2K1NR w KQkq - 5 8,c2a4 c8d7 a4b4 d4c2 e1f1 c2b4,1532,ga op ve
1NWq3,2r1r1k1/pp3pp1/3bp2p/1b1p1n2/6B1/3N2Pq/PP3P1P/1RBQ1R1K b - - 2 21,f5g3 f2g3 b5d3 g4h3,1527,ge
BMcU6,r2qr1k1/3bbppp/p1np1n2/1ppN4/8/PB1P1N2/1PP2PPP/R1BQR1K1 w - - 1 14,c1g5 f6d5 b3d5 e7g5 e1e8 d7e8 f3g5 d8g5,1569,ab
8dEB7,4N3/5p1k/2R3bp/p3N1p1/1q1b4/4Q2P/5PP1/6K1 w - - 2 37,e3g3 b4e1 g1h2 d4e5 f2f4 e5f4 g3f4 g5f4,1548,fe
L4TXT,6rk/p4Q1p/4pp2/5q2/3P4/4PP2/P1r3PP/R4RK1 w - - 1 21,f1f2 c2f2 g1f2 f5c2 f2e1 c2c3,1563,al en
20oYM,8/5Rpk/p1r1p2p/1b6/1n6/6BN/P2K1PPP/8 w - - 1 36,g3e5 c6c2 d2e3 c2e2 e3f3 e2e5,1527,en sp
5pjHB,q3r1k1/6p1/2p3Q1/1p4N1/8/2P5/5bPP/5RK1 w - - 0 29,f1f2 e8e1 f2f1 a8a7 g1h1 e1f1,1516,al en gr mt
DOECr,8/6p1/4R1p1/1k1p4/p2P4/2n1P1P1/5P1P/6K1 w - - 1 47,e6g6 a4a3 g6g7 a3a2 g7a7 c3a4,1507,en ve
FIStC,r4rk1/3n1ppp/3p1n2/p7/3NP3/3PPP2/PqPQ3P/1R3RK1 b - - 2 16,b2a2 b1a1 a2b2 f1b1 b2b1 a1b1,1567,ge
2pGwb,3r1k2/p3qp2/np3r2/6Q1/3Rp1P1/P3P2P/1P1KBP2/2R5 w - - 0 28,e2a6 f6f2 d2e1 e7g5,1550,ab
LwxMQ,1rb1k1r1/p4p2/2p1pP1p/2pp4/3P4/P1q2N2/2P2PPP/R2QR1K1 w - - 3 15,a1b1 b8b1 d1b1 c3f3,1503,fe
7ehnQ,r1bqr3/pppn1pk1/5np1/8/3N1Q2/4P3/PPpN1PP1/R3K2R b KQ - 1 15,e8h8 d4f5 g6f5 f4g5 g7f8 h1h8 f8e7 h8d8,1565,al op sp
LzdCJ,r2k1r2/pppn3Q/3p4/q7/3P4/2P2N2/1P1K1PPP/4R3 b - - 0 24,a5f5 h7e7 d8c8 e7e8 f8e8 e1e8,1537,gr mt op
94r46,1r4k1/5ppp/2p5/8/R1pP1PP1/1rP1BK1P/1b5R/8 b - - 0 29,b3c3 h2b2 b8e8 b2e2,1500,en ve
LIFNC,r4rk1/1Qp1nppp/p1p2q2/4b3/4P3/6P1/PPP2P1P/RNBR2K1 w - - 1 13,c2c3 f8b8 b7a8 b8a8,1531,ge
GDqe3,R2br1k1/5p1p/3p2p1/1P1P4/2p2P2/2B5/6PP/6K1 w - - 0 25,c3a5 d8b6 a5b6 e8a8,1573,ab en
LBIgX,2b3k1/6pr/rpp1pn1p/p6q/P1PP4/BP4Q1/5PPP/R3K2R b KQ - 1 18,a6a7 g3b8 g7g5 b8c8 h5e8 c8e8,1585,fe ga
Dv409,6k1/p4pp1/4b2p/2p3r1/8/2P4P/P4Q2/4RK2 w - - 2 30,f2b2 e6h3 f1e2 g5g2 e2f3 g2b2,1576,en sp
9dOdq,1Q5k/6pp/1p5r/P1r1p2q/5p2/1BP2P1b/1P2R1P1/3R3K b - - 1 35,c5c8 d1d8 c8d8 b8d8 h5e8 d8e8,1540,gr mt
0XeIv,8/5pp1/8/7p/1B6/6k1/4K3/8 w - - 7 53,b4d6 g3g2 d6e7 f7f6,1571,en ve
2eBLY,r5nr/p3kppp/bp1Np3/3pP3/8/8/P2N1PPP/2R1K2R b K - 5 19,a8d8 c1c7 d8d7 c7d7 e7d7 d6f7 g8e7 f7h8,1590,ge
4iGu0,r4rk1/pp2bppp/4pn2/n1pq4/8/PP2PNN1/1BQP1PPP/1R2K2R b K - 7 15,d5b3 c2b3 a5b3 b2f6 g7f6 b1b3,1561,ab
K6bvM,r4rk1/pp3p2/5Q2/8/6p1/6Pq/P6P/R4R1K b - - 1 31,h3h5 f1f5 h5g6 f5g5 g8h7 g5g6,1513,en fe
KkXcL,2Qq4/5kpp/5r2/8/4R3/r2pp3/6PP/5RK1 w - - 10 38,c8d8 f6f1 g1f1 a3a1,1530,al en mt
1JFXH,2r3k1/pp3pp1/5n1p/3p4/3P1b2/2P2NNP/P4PP1/5RK1 b - - 0 19,c8c3 g3e2 c3a3 e2f4,1583,en ga
CyA4k,rr4k1/4q3/2p1p1p1/3pPpPp/1P1P1P1P/1Q6/5P2/2R1K2R w K - 3 25,c1c6 a8a1 e1e2 a1h1,1505,en sp
Ji8xS,7k/p3r1pp/8/4Qb2/1P6/4KRb1/PB1P2q1/2R5 b - - 1 37,g3e5 c1c8 f5c8 f3f8,1572,gr mt op
Mqvqo,8/5k2/1p5p/4K3/P4P2/8/8/8 b - - 2 37,h6h5 e5f5 h5h4 f5g4 f7f6 g4h4 f6f5 h4g3 f5e4 g3g4,1541,en ve
KwReV,r4rk1/pp1bb1pp/2p1p3/q2p1p1Q/3P3P/2PBP3/PP1N1PPB/R3K2R w KQ - 0 13,d2f3 d7e8 h5g5 e7g5,1504,ge
JHVK1,2k5/ppp2ppp/2p3n1/8/r3rB2/P5K1/1PP1N1PP/4RR2 w - - 4 24,e2c3 e4e1 f1e1 a4f4,1574,ab
FDBBj,B2q1rk1/2p2p1p/p5p1/7n/2Pb2b1/1PN3P1/P2Q3P/R1B2RK1 w - - 1 18,g1g2 d8a8 c3d5 d4a1,1525,fe
4kkEq,2rq1rk1/1p2ppbp/p2p2p1/3N4/2nPP1Q1/1P1BP2P/P5P1/R4RK1 b - - 0 21,c4a5 g4c8 d8c8 d5e7 g8h8 e7c8,1573,al ga op
6MKgU,8/8/8/8/4k2P/r7/2pR4/2K5 w - - 0 50,d2h2 a3a1 c1c2 a1a2 c2c3 a2h2,1552,en sp
5MqL0,3Q1bk1/5ppp/p7/P1p1B3/q1P5/5rP1/5P1P/4R1K1 b - - 7 30,a4c2 d8f8 g8f8 e5d6 f8g8 e1e8,1536,al en gr mt op
Jhllr,r1b1r1k1/pp3p1p/2p2np1/3p4/1P3PP1/P1NBq2P/2Q4K/4RR2 b - - 1 20,c8g4 e1e3 e8e3 h3g4 f6g4 h2g2,1585,ve
5LR54,5k2/1p4pR/4pp2/p2p3P/3P4/1r2PNK1/5P2/8 w - - 2 37,f3h4 f8g8 h7h8 g8h8,1545,en ge
JhBUV,8/8/8/1p1p1k2/p1p1pPr1/P1P1R1Pr/1P4R1/6K1 b - - 9 44,g4f4 g3g4 f5g6 e3h3,1504,ab en
AI1AV,2R3k1/p2bqpp1/1r5p/8/1P1PB3/P3P2P/5PP1/2R3K1 b - - 2 31,d7c8 c1c8 e7f8 e4h7 g8h7 c8f8,1560,en fe
60jBa,4R3/r7/8/3p1p1p/pnkN1P1P/4KP2/8/8 b - - 5 54,c4c3 d4b5 c3c4 b5a7,1530,en ga
8XMVq,R7/P5k1/8/4p2p/r7/6K1/5P2/8 b - - 2 43,g7f7 a8h8 a4a7 h8h7 f7f6 h7a7,1579,en sp
CoZ2E,1kbR4/pp4Qp/2p5/2q3p1/2B1p3/4P3/PPP2rP1/1K6 b - - 6 29,c5c4 g7e5 b8a8 d8c8,1514,al en gr mt
J9wwX,8/npk5/p1p1K3/P2p4/1P1P4/2P5/4B3/8 b - - 12 43,a7b5 e2b5 a6b5 e6e7,1565,en ve
8RS4h,r1b1kb1r/1p1n1p1p/p1n1p1p1/2ppP3/Pq1P1P2/R1N1BN2/1PP1B1PP/3Q1RK1 b kq - 6 11,b4b2 a3b3 b2b3 c2b3,1575,ge
75sQ2,8/5p1p/4pQpk/4P3/2b5/2P5/4rbPP/R4K2 w - - 7 36,f6f2 e2a2 f1e1 a2a1 e1d2 a1a2,1501,ab en
BnQDv,4Q3/p1q5/kr1p3p/2pP2p1/2Pb4/3P3P/P5P1/4R2K b - - 0 33,c7b8 e8a4 a6b7 e1e7 b7a8 e7e8,1526,en fe
Bb6Ue,8/5pk1/1r4p1/4RPKp/7P/6P1/8/8 w - - 1 45,f5g6 f7f6 g5h5 f6e5,1563,en ga
LAnEW,3r2k1/p4pp1/7p/8/1r6/3B1q2/P1Q2P1P/R3R1K1 w - - 0 22,e1e3 b4g4 g1f1 f3h1 f1e2 h1a1,1595,sp
1OnoK,5r1k/6bp/p5p1/2pQ4/4p3/2P1P1B1/PP2q1PP/R5K1 w - - 2 24,g3d6 e2f2 g1h1 f2f1 a1f1 f8f1,1582,en gr mt op
C7j4P,6k1/4q1p1/p3Pr1p/1nPP4/P1Q5/8/7P/4R1K1 b - - 0 33,b5c7 d5d6 f6g6 g1h1 e7g5 e6e7,1544,ab en ga ve
8klgs,8/6k1/3p2p1/p4p2/P1B2P2/1P4Pr/5K2/8 b - - 0 47,g7h6 f2g2 h3h5 c4e2 h6g7 e2h5,1579,en ge
6TBOx,5k2/pp3r2/1bp5/3Q4/3P4/2P4P/PP5K/8 w - - 0 37,d5e5 b6c7 e5c7 f7c7,1519,en fe
A0ceO,7r/pp3ppp/2p5/1N6/8/2Rk1r2/P4B1P/6K1 b - - 1 29,d3e2 b5d4 e2d2 c3f3,1538,al en ga
M2U6D,2r4r/pp4k1/3p1qpp/5p2/2P1pP1R/1Q6/P1P3PP/3R2K1 b - - 4 24,f6h4 b3b7 g7g8 b7c8 g8f7 c8h8,1559,en sp
3QpML,5r1k/2Q2ppp/p1N1b3/3p2q1/2nP4/2P2P2/6PP/4R1K1 b - - 12 29,f8c8 c7c8 e6c8 e1e8,1550,gr mt op
Cf75P,8/kp6/p7/2p2p2/3q4/PQ6/1Pr2P2/K3R3 b - - 7 40,c2f2 e1e7 f2f1 a1a2 d4e4 e7e4,1584,en ve
GCtSt,r2qkb1r/ppp3pp/2np2b1/4p1B1/2BP2Q1/2P5/PP3PPP/RN2K2R b KQkq - 3 10,d8d7 c4e6 d7e6 g4e6,1548,ge
CDJeh,r2q1rk1/2p2pp1/pb1p3p/7n/1P2P1R1/3PN2P/3Q2PN/R6K b - - 4 22,h5f6 g4g7 g8g7 e3f5 g7g8 d2h6,1535,ab al op
DIxUh,5rr1/Bp1kb2n/3p4/7p/P3P2P/1P4p1/5PPN/R3R1K1 w - - 0 25,h2f3 g3f2 a7f2 f8f3,1578,fe
8BReM,8/8/p7/1p3b1p/1P1p2k1/P2Pr1P1/5K2/1B5R b - - 3 38,f5d3 h1h4 g4g5 h4d4,1508,en sp
LjjBu,5rk1/6pp/3ppr2/QP1p4/3Pp3/2P1P3/4qPPP/R4RK1 w - - 1 22,b5b6 f6f2 f1f2 e2f2 g1h1 f2f1 a1f1 f8f1,1501,en gr mt op
MOTG6,6k1/8/8/8/2pK4/4P3/8/8 b - - 1 50,c4c3 d4c3 g8f7 c3d4 f7e6 d4e4,1574,en ve
98vIs,r2r2k1/pp3ppp/1qn1bn2/2Bp4/3P4/2N5/PP2BPPP/R2QK2R b KQ - 4 13,b6b2 c3a4 b2a1 d1a1,1511,ge
3ni0P,2b5/p1q3k1/3R4/2p2p1r/NpP3n1/1P4Q1/P5P1/6K1 b - - 0 31,h5h6 d6g6 g7g6 g3c7,1546,ab
9NE8b,2rr4/1bqnbkpp/pp3n2/8/3RP3/2N2QPB/PPP2P1P/2KR4 b - - 3 19,e7c5 d4d7 d8d7 d1d7 c7d7 h3d7,1570,fe
I6AEv,6k1/1R5p/p5p1/3p2r1/r5N1/5P1P/1P4P1/6K1 b - - 0 31,d5d4 g4f6 g8f8 f6h7,1519,al en
BVuCp,2r2k2/6Rp/p4Bp1/1pPp1q2/3Q1P2/3n2P1/8/6K1 b - - 6 51,c8c5 f6e7 f8e8 e7c5,1559,en ga
APkYg,5r2/1k5p/p1p1p1p1/2Pp2P1/1P1P3P/4P3/2K1R1R1/r7 w - - 6 44,g2f2 f8f2 e2f2 a1a2 c2c1 a2f2,1546,en sp
9eOBq,5rk1/p3q1p1/1p2p1Q1/3pP3/8/P3PNR1/1P4PP/2n3K1 w - - 0 26,f3g5 c1e2 g1h1 f8f1,1576,en ga gr mt
LC6Gd,7k/1b1q1pbp/pp2p1p1/2r1P1N1/8/5N2/PP2QPPP/3R2K1 b - - 1 23,d7c7 d1d8 c7d8 g5f7 h8g8 f7d8 c5c1 f3e1,1502,al ga op ve
GESNN,4r1k1/1pq2p1p/p1b3p1/4r1Q1/8/1P6/P2R1PPP/2R2BK1 w - - 7 24,g5h6 e5h5 h6h5 g6h5,1533,ge
MgKKR,3r4/1pkr1pp1/1npN3p/p3P3/3R1P2/6P1/1P1R2P1/2K5 b - - 6 28,b6c8 d6e8 c7b6 d4d7,1597,ab al en
2gIRc,r4rk1/5pp1/pq3P1p/1p6/8/PN4Q1/1bP3PP/3R1R1K b - - 2 23,b2f6 d1d6 b6c7 f1f6,1595,fe
M4IsU,1q3bk1/r3r2p/1n2p1N1/pb1p1pP1/1p1P1P2/1P2P3/PQ3KPR/1N5R b - - 0 30,h7g6 h2h8 g8f7 h1h7 f7e8 h8f8 e8f8 h7h8 f8g7 h8b8,1572,al op sp
LhWWp,5rk1/p4ppp/8/Q7/4q3/P7/1PP3PP/R1BrRb1K w - - 5 22,e1e4 f1e2 a5e1 d1e1,1590,ab gr mt
C3HzW,6k1/p1p1q1b1/2Pp3p/1P1b1ppP/3N4/5B2/3R1PP1/5K1R b - - 2 31,g7d4 f3d5 g8g7 d2d4 e7e5 d4d1,1535,en ve
JjYbZ,r1bqr1k1/p1p2p2/2pp1n1p/2b3p1/4P2B/2NB1Q2/PPP2PPP/R3R1K1 w - - 0 13,h4g3 c8g4 f3f6 d8f6,1542,ge
74nHI,1rbq1r1k/1pb1npp1/2pn3p/4B2Q/2P5/P2PP1P1/3N1PBP/1R3RK1 b - - 2 19,e7g6 h5h6 h8g8 h6g7,1537,fe mt
CnL6M,1r6/3r1k1p/6nR/1p1p1Np1/1Pp5/4R3/2P5/1K6 b - - 5 43,b8e8 h6h7 f7f6 h7d7,1551,en sp
5U1yQ,3r1r2/p6k/3p1qpN/1pp1n3/2b1P3/PPQ5/2P2PPP/R1BR2K1 w - - 1 22,b3c4 f6f2 g1h1 f2f1 d1f1 f8f1,1572,gr mt op
4RIUZ,8/6p1/5p2/1KbP4/2Pk4/6p1/6B1/8 b - - 2 50,c5a7 d5d6 a7c5 d6d7 c5e7 c4c5 f6f5 c5c6 e7d8 b5a6,1579,en ve
J8EbE,2r2k2/pp1q2pB/4pr2/2bp4/8/4P3/PPQ2PPP/R4RK1 w - - 0 19,c2e2 g7g6 h7g6 f6g6,1595,ge
4jTZ8,3r2k1/5p1p/p2b2p1/2N5/3P4/P1R1B2P/4b1P1/6K1 b - - 8 32,d6g3 e3g5 d8d4 c3g3,1548,ab en
1S0Lk,3R2k1/2p3r1/6r1/1p3p2/1B2n3/1P6/1PP5/2K1R3 b - - 1 33,g8h7 e1h1 g6h6 h1h6 h7h6 b4f8,1569,en fe
9qsW5,2r2rk1/p4p1p/2nq2p1/1p2p3/1P1pB1Q1/P2P4/2P2PPP/R4RK1 w - - 0 19,f2f4 f7f5 e4f5 f8f5,1524,ga
KJaT4,r7/p2q1k1r/4p3/3pPp1p/6pQ/2P5/P1P3PP/1R3RK1 b - - 0 23,d7e7 h4e7 f7e7 b1b7 e7f8 b7h7,1549,al en sp
4fiPg,2Q1n1k1/2p2ppp/8/8/8/P3qP2/1r1r1P1P/4RRK1 b - - 1 22,d2f2 c8e8 e3e8 e1e8,1518,gr mt
2TQMa,8/p7/1pp4p/3k1pp1/PP1P4/2K2PP1/7P/8 b - - 0 36,c6c5 d4c5 b6c5 b4b5,1580,en ve
DjcAd,2kr3r/pp1n1p2/2p1bp1q/3p3p/3P1P2/3Q2P1/PPPN3P/2KR1B1R b - - 0 15,h5h4 f4f5 e6f5 d3f5,1554,ge
745kA,r3kb1r/p3pppp/8/1p1P4/Q2n1q2/2N2B2/PP3PPP/R3K2R w KQkq - 0 14,c3b5 d4f3 g2f3 f4a4,1527,ab
AZnMl,4r2k/7p/pp4p1/8/3P1p1q/3Qbb1P/PP4P1/4RRBK w - - 0 28,g1e3 h4h3 h1g1 h3g2,1573,fe mt
L1JGq,r1b4k/ppp3pp/5n2/2b1r3/2B5/8/PPP2PPP/RNB2RK1 w - - 0 15,c1f4 e5e4 f4g3 e4c4,1597,ga
JSnTZ,1Q6/6K1/8/3p3p/3Pk3/6P1/8/5q2 b - - 2 63,f1f5 b8b1 e4d4 b1f5,1587,al en sp
6CSOz,6k1/5pp1/5b1p/4r3/p1P2Q2/q3B3/5PPP/2R3K1 w - - 0 37,c4c5 a3c1 e3c1 e5e1,1553,en gr mt op
4NG2r,2k3r1/p1pq1p2/4p3/1p6/3PP3/3Q4/PPP3r1/2KR3R w - - 0 25,b2b4 g8g3 h1h8 c8b7,1571,en ve
EeB7P,4rbk1/p4ppp/4r3/2p5/3pPPqP/1P3QP1/PB2RK2/4R3 b - - 4 31,g4h3 e1h1 h3h1 f3h1,1523,ge
0ljkA,r2q1r2/pppn1pk1/6p1/3P2R1/7Q/8/PPP3PP/5RK1 b - - 0 19,d8e7 g5g6 f7g6 h4e7,1534,ab
DRKk9,rn1qk1n1/1bp5/pp1pp3/5p2/3PP1pb/2N5/PPPQ1PBN/R3K2R w KQq - 0 16,e1c1 h4g5 f2f4 g4f3 h2f3 g5d2,1586,fe
CjYhb,3r4/5pkp/4pbp1/8/2B5/5QPP/Pq2rP2/4R1K1 w - - 0 35,e1e2 b2c1 g1h2 c1c4,1583,en ga
9YEcn,r5nr/ppp1k2p/2npb3/8/4P3/1BB1P3/PPP4R/RN2K3 b Q - 4 15,g8f6 c3f6 e7f6 h2h6 f6g5 h6e6,1508,al sp
7O7UQ,4rk1B/p2Q1p1p/2pp4/P7/4n1p1/3q4/P2P1PPP/4R1K1 w - - 2 26,e1f1 d3f1 g1f1 e4d2 f1g1 e8e1,1575,al en gr mt op
3L4L7,8/1p6/4k1p1/1PP1pp1p/7P/5P2/2K3P1/8 w - - 1 33,c2d3 e6d5 c5c6 b7c6 b5b6 d5d6,1555,en ve
2NRgu,2r1r1k1/pb5p/6p1/q1Pp1p2/Q1n5/4PNP1/P4PBP/2R2RK1 w - - 3 22,a4d7 b7c6 d7c8 e8c8,1516,ge
KhaLl,8/3n1pkp/p5p1/Qp4r1/3Np2q/2P4P/PP3PP1/4R1K1 w - - 3 33,a5d8 g5g2 g1g2 h4d8,1597,ab en
0TuhN,2k4r/4ppb1/p1p3p1/1p4Br/2PPq2P/N1P3Q1/P4PK1/R4R2 w - - 3 22,g3f3 h5g5 h4g5 h8h2 g2h2 e4f3,1508,al fe op
7v5Io,r3r1k1/pp1n2pp/2p3q1/3p1p2/3Pn1b1/2PQ1N2/PPB1NPP1/R3R1K1 b - - 1 18,e8e6 e2f4 g6h6 f4e6,1557,ga
0qHcX,1B6/p1Q5/6qk/3p2b1/2pPb1P1/P3P3/1P1K4/8 b - - 1 38,g6g7 c7h2 h6g6 h2h5 g6f6 b8e5 f6e7 e5g7,1599,en sp
KXuNH,2r3k1/5p1p/4bQp1/1p6/1q6/2N5/6PP/4R2K w - - 1 37,e1e6 b4b1 c3b1 c8c1 e6e1 c1e1 f6f1 e1f1,1509,en ga gr mt op
JFII0,8/8/5kpp/4p2P/4PpK1/5P2/6P1/8 w - - 0 57,h5g6 f6g6 g4h3 g6g5 h3h2 g5h4,1504,en ve
FMmQ9,3r4/5pkp/4p1p1/8/P3R3/1B1N3P/2P2PPK/q7 b - - 0 35,a1b1 e4e1 b1e1 d3e1,1514,en ge
JlDNz,r1bq3r/bpp2pk1/p2p2n1/4P1Qn/1PBp1Pp1/P6P/1BPN2PN/R2R3K w - - 1 22,g5d8 h5g3 h1g1 d4d3 b2d4 a7d4,1539,ab mt
6OdcA,r1r3k1/1pqnbppN/p2p3p/3PpB2/2b3Q1/4B2P/PPP2PP1/R4RK1 b - - 5 16,c4f1 e3h6 g7g6 f5g6,1556,fe
KFXK2,k2r2r1/pp6/3PQ2p/q1npN3/7p/P2B3P/1PP2PP1/2K4R w - - 1 23,e6d5 c5d3 d5d3 a5e5,1548,ab sp
KKJgK,6k1/1b3ppp/p3p3/1p6/3Nq3/P4B2/QP4PP/2rR3K w - - 2 26,a2b3 e4e1 d1e1 c1e1,1541,gr mt op
Mlb2K,8/3R4/3p4/5pPp/2k2P1P/4P3/r1p5/3K4 w - - 0 53,d1c1 c4c3 d7c7 c3d3,1560,en ve
9jVrs,r6r/p2n2Q1/2pkpn2/q2p4/3P4/P1N3P1/2P2PBP/R4RK1 w - - 1 19,c3e2 a8g8 g7f7 h8h7 f7h7 f6h7,1581,ge
0okNt,4r1k1/pp3pb1/2p3p1/4r3/1q2n3/3B1QN1/PPP3P1/1K1RR3 w - - 0 21,g3e4 e5e4 c2c3 g7c3 f3f7 g8f7,1580,fe
FSZTb,r4r2/p5kp/bp2p1q1/3p3R/3n2P1/2N5/PP1Q1PB1/2R1K3 b - - 1 21,g6g4 h5g5 g4g5 d2g5,1586,ga
MZOvx,r1b2r1k/pp4pp/5b2/2Pqpp2/2Bn4/8/PB1N1PPP/R1Q1R1K1 b - - 1 18,d5c5 b2a3 c5c6 a3f8,1570,sp
Amlgq,2Rr2k1/3Q1ppp/5q2/2p5/8/7P/2r2PP1/5RK1 b - - 5 33,c2d2 d7e8 d8e8 c8e8,1559,en gr mt op
K43L7,5r2/3k2P1/1p6/2p1R2P/8/p5K1/8/8 b - - 0 57,f8g8 h5h6 a3a2 e5e1,1585,en ve
7mll4,5k2/pppn2pp/5pb1/2p5/2P2P1N/1P5P/P2N2P1/4K3 b - - 2 26,f8f7 f4f5 g6h5 g2g4 h5g4 h3g4,1526,en ge
19yXP,3r3k/6pp/pp3q2/8/2Pn4/8/P2Q1PPP/1R1R2K1 w - - 9 31,h2h3 d4f3 g2f3 d8d2 d1d2 f6g5 g1f1 g5d2,1562,ab al en ga
Kfut6,6kr/pp3np1/2pp2Qp/5P2/3b2N1/8/4K2P/r7 b - - 0 32,f7e5 g4f6 g8f8 g6e8,1513,en fe mt
MddZ1,4rr2/p1p4k/1p1q4/5p1R/8/2NbB3/PPP3PP/4R1K1 b - - 0 26,h7g6 h5h6 g6f7 h6d6 c7d6 c2d3,1510,sp
BLIf5,3r2k1/5ppp/1Q1Br1q1/4p3/8/2P5/P1bR1PPP/4R1K1 b - - 2 21,e6d6 b6d8 d6d8 d2d8,1534,gr mt
6BpMG,rn1k3r/1p3Qpp/p3p3/4P3/P2q4/3Bn3/2P4P/3R1R1K b - - 2 21,d4d5 d3e4 d5d1 f1d1,1586,fe ve
2EUyk,1r4k1/2p2pp1/p1p3b1/7p/2PPp3/1N2PqPP/P1Q2P2/4K1R1 b - - 3 22,g6f5 b3d2 f5g6 d2f3,1587,en ge
HXzms,r1br3k/pp1n1npB/2p1pqNp/8/3P1P2/B1P5/P1Q3PP/R4RK1 b - - 6 18,h8h7 g6f8 h7g8 c2h7,1523,ab mt
2F4nG,6k1/pp1r2p1/1n2qpNp/3P1R2/7P/3Q4/P4PP1/6K1 b - - 0 26,d7d5 f5d5 b6d5 d3d5 e6d5 g6e7 g8f7 e7d5,1585,al en ga op
CiRbz,5k1r/R7/5K2/8/8/8/8/8 b - - 14 61,f8g8 f6g6 g8f8 a7a8 f8e7 a8h8,1561,en sp
1A79s,2r3k1/1p4p1/p4p1p/4b3/Pq6/1P1R2P1/3R2PP/5Q1K w - - 7 34,f1f5 c8c1 d2d1 b4e1 d1e1 c1e1 f5f1 e1f1,1594,en gr mt op
7dOsD,8/8/1K5p/5pk1/2B3p1/6P1/8/8 w - - 0 58,b6c6 f5f4 c4f1 f4g3 c6d5 g5f4,1598,en ve
Dc7dR,4rbk1/2Q2ppp/q4n2/2pp1N2/P7/1P2P3/5PPP/2RR2K1 w - - 7 29,f5g3 f8d6 c7c5 d6c5,1599,ge
35Mfz,4q1k1/p1p3b1/1p1p2n1/2nP2Qp/2P5/1P4PP/P4RK1/5R2 w - - 2 35,g5h5 g6f4 f2f4 e8h5,1596,ab
Jp3tb,r4kbQ/ppp5/3b2qp/2n3p1/3B4/P2P3P/1PPK1P2/4R2R b - - 13 30,c5e6 e1e6 g6e6 h8g7 f8e8 h1e1,1500,fe op
572UT,1r4k1/5p2/1r4b1/3p2Pp/2P4P/3P4/2Q5/2K2R2 w - - 3 39,c4d5 b6b1 c2b1 b8b1 c1b1 g6d3,1532,al en
2Js4G,r1bqkb1r/ppp2ppp/1nnp4/8/3P4/1BP5/PP3PPP/RNBQK1NR b KQkq - 3 7,c8e6 d4d5 e6d5 b3d5,1525,ga
3zrc9,2k4r/2p2p1p/p1P1p3/1P1r1pq1/8/1P2P3/1N2Q1PP/5RK1 b - - 0 23,a6b5 f1a1 c8d8 a1a8 d8e7 a8h8,1595,en sp
7r6b8,b2r2k1/5ppp/1Qnq1b2/3p4/Bp3B2/5N2/1PP2PPP/4R1K1 b - - 7 21,d6f4 b6d8 c6d8 e1e8,1562,gr mt op
7OBt3,rnb1k2r/p1pp1ppp/1p6/2b1q3/5P2/2PQ2P1/PP2B2P/RNB2R1K b kq - 2 12,c8b7 e2f3 b7f3 d3f3,1567,ve
6owkA,2rqkb1r/4pppp/p7/1pnn2N1/8/Q1NP4/PP3PPP/R1B2RK1 w k - 0 15,d3d4 b5b4 a3b4 d5b4,1578,ga ge
LdlPN,rn3rk1/p1p3pp/1p1pp1q1/2P2p2/3P4/B1Q1P3/P4PPP/3R1BK1 b - - 0 16,d6d5 c5b6 a7b6 a3f8 g8f8 c3c7,1541,ab
3ae1A,8/pp2kp2/4p1b1/8/6N1/PP6/1P1r1KPP/4R3 w - - 1 27,e1e2 d2e2 f2e2 g6h5 e2f3 f7f5,1556,en fe
9gokZ,8/2nb1k2/2n1p1p1/1pPpPpPp/1P3P1P/2BNK3/8/3B4 w - - 9 39,d1e2 d5d4 c3d4 c7d5 e3f2 c6d4,1558,al en ga
BeWxg,8/pr3k1p/5pp1/1PP1rp2/R2p4/3K4/5PPP/1R6 w - - 1 32,d3d4 e5e4 d4d5 e4a4,1580,en sp
EaXsw,5rk1/pp3qb1/2ppp2p/6p1/1PP1P1Q1/4N1P1/P5PP/2R3K1 w - - 2 24,c1f1 f7f1 e3f1 g7d4 f1e3 d4e3 g1h1 f8f1,1520,en gr mt op
I3YEu,r1br1k2/pp3p1p/4pQ2/qB3N2/8/8/P4PPP/2R2K1R b - - 0 19,a5b5 f1g1 e6f5 f6d8,1544,ve
MLGbM,r1b2rk1/p1p1bppp/1p2pn2/8/3qN3/P2B4/1PPBQPPP/R3K2R b KQ - 1 12,d4b2 d2c3 b2c3 e4c3,1532,ge
1Y4KK,rn1qkb1r/ppp2ppp/4b3/3n4/2pPN3/2N1P3/PP3PPP/R1BQKB1R w KQkq - 1 8,f1c4 d5c3 e4c3 e6c4 d1a4 b7b5,1582,ab
4uzZi,r1b2rk1/pp3ppp/2pp1q2/7Q/8/1B1P4/PP3PPP/2R1R1K1 b - - 0 17,f6b2 h5f7 f8f7 e1e8,1568,fe mt op
CJHYz,1rb3k1/3nr1pp/p3N1p1/7P/1nB2P2/2N1BQ2/1qPK4/3R3R w - - 0 23,h5g6 b2c2 d2e1 c2c3 e1f2 c3c4,1548,al ga
Mqzmw,8/8/7R/4r3/4k3/4p3/4K3/8 b - - 13 56,e5a5 h6h4 e4f5 h4h5 f5f4 h5a5,1503,en sp
Hf3mY,3r1k2/p5RR/4r3/8/8/b1P2N2/2n2PPP/7K w - - 6 30,g7a7 d8d1 f3g1 d1g1 h1g1 e6e1,1531,al gr mt op
GI0bx,8/p3b3/1p2P1k1/8/2PB1K2/8/8/8 b - - 0 42,e7c5 d4c5 b6c5 f4e5,1530,en ve
FKwRI,r4r2/4Npbk/b2p1npp/3PP3/N4P2/q2p4/P4BPP/R2Q1RK1 b - - 0 20,d6e5 f2c5 a3c5 a4c5,1564,ge
GmaEh,8/5p1k/4p1P1/1p1rPq1P/p2Pn3/P1P1Q2R/1P4K1/8 b - - 0 36,f7g6 h5g6 h7g6 e3h6 g6f7 h3f3,1576,ab al en fe
MPTAT,7r/4p3/2p2b2/1p1n4/2k4P/Q4R1K/6P1/2q1B3 b - - 14 43,d5f4 f3f4 c1f4 a3b4 c4d5 b4f4,1535,op sp
J8eCd,r3k2r/1b1pppb1/p5pp/1N1nP3/2q5/2N1BP2/PPPQ2PP/2RR2K1 b kq - 0 16,d5e3 d2d7 e8f8 d7d8 a8d8 d1d8,1536,ga gr mt op
8mFlW,6nB/ppp1k3/8/7p/2PR2pn/1P2P1p1/P7/6K1 w - - 0 29,d4d5 h4f3 g1g2 h5h4,1519,en ve
KQa3G,rn2kb1r/p2p1ppp/bqp1pn2/8/Q1PP1B2/5N2/P3PPPP/RN2KB1R w KQkq - 2 8,c4c5 b6b2 a4b3 b2a1,1585,ge
4SQQX,r5k1/pp1qrpp1/2n3p1/1N1p4/6P1/3P3P/PPP1QP2/2KR3R w - - 0 19,e2f3 c6e5 f3g3 d7b5,1566,ab
0jWnq,r2q2k1/1R3pp1/2P4p/p2r1b2/P2P4/6P1/1Q3PP1/1R4K1 b - - 0 30,f5b1 c6c7 d8f8 b7b8,1579,en fe
Ktgi9,1r6/p4R2/8/3KP1R1/8/2P1k1pr/PP6/8 w - - 2 37,e5e6 b8b5 d5d6 b5g5,1547,en sp
Hx5MM,1r3rk1/pb3ppp/1p2p1q1/n3P3/8/2Q2NP1/PP1R1PBP/3R2K1 b - - 4 20,f8c8 c3c8 b8c8 d2d8 c8d8 d1d8,1539,gr mt op
DEgCg,1k6/1p3p1p/pB1Nr3/3p4/6P1/7P/PP4K1/8 w - - 1 37,b6d4 e6d6 d4e5 b8c7,1509,en ve
81LDy,2r2rk1/p4p1p/bpn1p1pq/3pPP2/7N/PP4P1/2P2KBP/R1BQ4 b - - 0 22,h6g7 f5f6 g7h8 c1h6 c6e5 h6g7 h8g7 f6g7,1523,ga ge
CFEkc,5r1k/pp4pp/4Q3/1P4q1/1N5n/P3P3/2r3PP/R4BK1 w - - 0 27,b4c2 f8f1 g1f1 g5g2 f1e1 h4f3 e1d1 g2d2,1672,al ga mt
H535O,1r6/p5pk/2R2b1p/4pP2/P2pP2P/6P1/1rRB4/6K1 w - - 3 29,g1g2 d4d3 c2b2 b8b2 g2f3 b2d2,1670,en fe
DQAKW,2r3k1/pb3pp1/1p2p2p/8/2P2q2/1P1Q4/P5PP/1B1R3K b - - 1 30,f4g4 d3d8 c8d8 d1d8,1608,en mt op
0d4kX,r1b1q1k1/2p3p1/3p3p/p1pPp3/2P1Rr2/P5Q1/1PB2PPP/R5K1 b - - 1 21,c8f5 g3f4 e5f4 e4e8 a8e8 c2f5,1686,ab
McvDT,1kb5/p1n5/1p1Q1p2/8/4p3/1P2PqP1/2K5/2R5 b - - 1 53,f3e3 c2b2 e3e2 c1c2 e2c2 b2c2,1688,en ve
4iSAR,r7/2p3p1/p1k1p2p/8/1Q1Pq3/2P2P1P/3K4/1R6 b - - 0 28,e4f3 b4b7 c6d6 b7f3,1615,en ga sp
BPtBV,r2q1rk1/5ppp/5n2/2bb1N2/Q7/2PP3P/PP1N1PP1/R1B2RK1 w - - 1 22,a4b5 a8a5 b5a5 d8a5,1609,ge
Lz7Sq,r3k1nr/pp2bpp1/4p3/4qNBp/7P/3Q4/PP3PP1/3R1K1R b kq - 3 16,e5f5 d3d7 e8f8 g5e7 g8e7 d7d8 a8d8 d1d8,1661,gr mt op
GhJ6f,rn1qkb1r/pb3p1p/4pp2/8/3p3B/P1P2N2/4BPPP/R2QK2R b KQkq - 0 13,d4c3 d1d8 e8d8 h4f6,1681,al
8aFLj,4r2k/pbpR2pp/2N5/1P4q1/2Q5/2P3K1/P4PP1/8 w - - 4 30,c4g4 g5g4 g3g4 b7c8,1648,en fe
JAI2u,3rr1k1/1p3pp1/7p/1PP5/P2p2P1/1N1QnPq1/6P1/R3R1K1 w - - 1 30,e1e2 e3g4 f3g4 g3d3,1632,ab
EszWO,8/p7/1p6/4p2R/1k6/N6P/r7/2K5 w - - 0 42,a3c2 b4c3 h5e5 a2c2,1648,en ve
APJhZ,r1q2rk1/p4p1p/1p4p1/2p2b2/4QP2/3B4/PPP3PP/3R1RK1 w - - 1 20,e4f3 f5g4 f3f2 g4d1,1627,sp
CV9yT,2r3k1/5p2/p2p1np1/1p1p3p/3Pp2q/PN2P1R1/2r2P1P/1Q3BRK b - - 4 26,c2f2 g3h3 h4g4 g1g4,1681,ge
3DY9K,3r2k1/p2Q1ppp/2p5/3p2n1/3q4/BP3P2/P5PP/4R2K b - - 1 27,g5e6 d7d8 e6d8 e1e8,1614,en gr mt op
F0K83,4Rrk1/p4ppp/2Q5/8/P1P3q1/8/2r2PPK/5R2 b - - 1 23,c2c4 e8f8 g8f8 c6d6 f8e8 f1e1,1693,al en
DW0IA,r2r2k1/1b2qpp1/p1n1p2p/1p6/2p1N3/1B1P2R1/PPPQ1PPP/R5K1 b - - 1 19,c4b3 d2h6 f7f5 e4f6 e7f6 h6f6,1660,fe
K8U2O,2kr2r1/1bqpnp1Q/pp2p3/2b5/P3P3/1PN3P1/1BP2PBP/R4RK1 w - - 3 15,b2a3 c5a3 a1a3 c7c3,1640,ab
0dadM,4r1k1/1p3pp1/r4b1p/2pqpb2/p1N5/P1BP3P/1PP1QPP1/R3R1K1 b - - 3 19,a6e6 c4e3 d5c6 e3f5,1640,ga
IAWFD,r4b1k/p4R1n/2p5/2p3p1/4N3/2P1P2P/PP4P1/6K1 b - - 2 28,a8e8 f7h7 h8h7 e4f6 h7g6 f6e8 g6f7 e8c7,1653,al en ga op ve
GWfVC,6k1/3R3p/p5pB/8/2p5/2P3P1/P1PK4/r4b2 b - - 6 30,a1a2 d7d8 g8f7 d8f8 f7e6 f8f1,1661,en sp
6Iums,1r4k1/4pp1p/3p1bp1/2p5/PrP1qP2/1P1R3P/3Q2PK/3BR3 b - - 3 33,e4f5 d1g4 f5d3 d2d3,1664,ge
5wnHf,2r1r1k1/p1q2ppp/1p6/8/8/BB4Q1/P4PPP/R5K1 w - - 3 25,a3b2 c7c1 a1c1 c8c1 b2c1 e8e1,1621,gr mt op
0p7pk,5rk1/3q1pb1/p1pp1Bp1/4p2p/p1B1P3/3PNR2/1rP1KPR1/8 b - - 1 28,a4a3 g2g6 g8h7 g6g7,1657,fe
0HayW,r1r3k1/4ppb1/3p2p1/ppnP3p/2R1P3/1P2BP2/P2RBKPP/8 w - - 0 22,c4c1 c5e4 f3e4 c8c1,1633,ab
KVrcR,8/8/8/7K/1R5P/2p3k1/p7/8 w - - 0 64,b4a4 c3c2 a4a3 g3f4,1677,en ve
MSAie,rn2k2r/pp2qpp1/1n1p3p/4p3/1P6/2N2N2/P2Q1PPP/2R2RK1 b kq - 1 17,a7a6 c3d5 b6d5 c1c8 e8d7 c8h8,1639,op sp
3fbw0,r1b2rk1/pp1nqppp/2pp4/4N2n/2PP4/2N1P2P/PP2BPP1/R2QK2R b KQ - 0 10,d7e5 d4e5 d6e5 e2h5,1646,ge
MlLQC,4r1k1/pp3ppp/8/q7/8/P3PQ1P/1r4P1/1R3RK1 b - - 1 26,b2b1 f3f7 g8h8 f7e8,1625,en ga gr mt
9XdTU,4b3/6p1/3k1p1p/p1p2P2/1pP1K1P1/1P3N2/1P5P/8 w - - 0 31,h2h4 e8c6 e4e3 c6f3 e3f3 d6e5 f3e3 h6h5 g4h5 e5f5,1641,al en
4Gtuq,r2Rr1k1/1p3ppp/p4n2/6Q1/1b6/1P6/PB2pPPP/4R1K1 b - - 0 23,a8d8 b2f6 g7g6 g5h6,1607,fe
1rlQ3,2b2nk1/5np1/p3p1p1/1p1pP3/7B/q2B1QPK/P7/7R b - - 3 28,g6g5 d3h7 f8h7 f3a3,1624,ab
6pDxj,8/7R/5p2/2K3k1/6P1/8/8/6r1 w - - 0 53,h7g7 g5h6 g7b7 g1g4,1663,en ve
4lnRM,1n3k1r/Q5pb/3bp2p/4q3/5PP1/8/PPP4P/2KR3R b - - 0 22,e5c5 a7c5 d6c5 d1d8 f8f7 d8h8,1632,fe ga sp
HyJou,4r1k1/4ppnp/p2p2p1/8/4PP2/1PQ2B2/q5PP/3R2K1 b - - 1 28,g7e6 d1a1 a2a1 c3a1,1631,en ge
0xim3,r4r1k/pQ3Npp/1np3q1/8/8/1B3P1P/PP2n1P1/3R3K b - - 0 24,f8f7 b7a8 b6a8 d1d8 f7f8 d8f8,1645,ga gr mt op
1omxy,r4rk1/pp2ppbp/2np1np1/2p2q2/2P5/PPNP1NP1/1BQ1PPKP/R4R2 w - - 1 13,e2e4 f5f3 g2f3 c6d4 f3g2 d4c2,1606,al ga op
Aq0kt,1r5r/pp1k4/3p1ppb/2p5/2P2Nq1/1PNPQ1P1/1P3PB1/5RK1 w - - 4 20,g2h3 g4h3 f4h3 h6e3 f2e3 h8h3,1649,ab
EBkJR,8/8/3k1KBp/5P1P/8/8/8/6r1 b - - 0 78,g1g5 f6g7 g5g1 g7h6 d6e5 h6g7,1658,en ve
LXrja,1r2k2r/q4pp1/4p3/7p/4Q2P/5NK1/5PP1/2R5 b k - 0 28,a7b7 e4b7 b8b7 c1c8 e8e7 c8h8,1636,en sp
J1iZR,r2qr1k1/1p1n3p/p2Q2p1/2pN1p2/P1PbP1B1/8/1P3PPP/R4RK1 w - - 0 19,e4f5 d4e5 d6e6 e8e6,1625,ge
FbrEH,7k/2ppq1pp/1p1b4/3QN3/p5NP/PnP3P1/1P6/5K2 b - - 0 30,d6e5 d5a8 e7d8 a8d8,1619,en gr mt
ImqPv,3n2r1/4R1p1/Q1kq1n1p/8/2pp4/4B3/1P4PP/6K1 b - - 3 34,c6d5 a6b5 d6c5 e7e5 d5e5 b5c5,1620,al
2rUz2,4r2r/2pk1qb1/p1p4p/2Pp1pp1/1P1P4/3QBP2/P5PP/R3R1K1 w - - 2 19,d3a6 e8e3 e1e3 g7d4,1630,fe
C7ay6,rnb1k1r1/ppp2p1p/3b4/3PN2n/2BP1ppq/2N5/PPP3P1/R1BQ1RK1 w q - 0 11,c1f4 g4g3 e5f3 h4f4,1696,ab
5zEou,5k2/5p2/p7/1p3RP1/5P2/5KP1/1r6/8 b - - 2 42,a6a5 g5g6 f8g7 g6f7 g7f8 g3g4,1612,en fe ve
GOsxi,r5qr/p1p1p1k1/1p1p4/4bB1N/4P3/1P6/P1P3PP/2BQ2K1 b - - 2 19,g7f7 d1d5 e7e6 f5e6 f7e7 e6g8,1645,sp
3vlJp,2kr1b1r/ppp2pp1/8/4P2p/3P4/2N1KQP1/PP1B3q/1R6 b - - 3 18,f7f6 b1h1 h2h1 f3h1,1627,ge
ISouc,r1bq2k1/pp2p1bp/1np2npB/4P3/2PP1Q2/1P6/P1B1N1PP/5RK1 b - - 0 24,f6h5 f4f7 g8h8 h6g7 h5g7 f7f8 d8f8 f1f8,1670,gr mt
2gD7j,2kr3r/1pp1qppp/p4n2/nP2N3/P1P1PPP1/N6P/2QB1b2/R3K2R w KQ - 1 19,e1f2 d8d2 c2d2 f6e4 f2g2 e4d2,1627,al ga
HqBNW,r1bq1rk1/1ppp1ppp/2n2n2/2b1p3/1P2P3/2N2N2/B1PP1PPP/R1BQK2R b KQ - 0 8,c6b4 a2f7 f8f7 a1a8,1696,ab
7EbZO,r3k1r1/7p/2p1pp2/2Np1b2/1Q1P4/5qP1/PP3P1P/R4RK1 w q - 3 22,f1e1 f5h3 e1e6 e8f7 b4b7 f7g6,1640,ve
Mi3ol,5B2/1ppQ3p/5pq1/pk6/8/P4P1P/4r1PK/8 b - - 3 40,c7c6 d7b7 b5c4 b7a6 c4c3 a6e2,1643,en sp
1LK1n,r1r5/1q3pnk/p4Q1p/1pPpP1pP/3P1p2/2PN4/R4PP1/R5K1 w - - 1 38,g2g3 c8c6 f6d6 c6d6,1659,ge
8H2pj,2r3k1/5p2/5P1p/p2R2p1/P6q/1P3Q2/6PP/2r2R1K w - - 2 34,f1c1 c8c1 d5d1 h4e1 d1e1 c1e1 f3f1 e1f1,1635,en gr mt
1ghkL,5rk1/pp2Q2p/1np3q1/3p2N1/7P/8/PP4P1/K3R3 b - - 0 28,g6g7 e7g7 g8g7 g5e6 g7g8 e6f8,1601,al en ga
MQEDx,6k1/pp4p1/4p1N1/5pPP/3bn3/5Qq1/PPP5/1KB5 w - - 1 28,f3d1 e4c3 b2c3 g3c3 d1d4 c3d4,1629,en op
0fHN3,5rk1/p1rq2p1/1p1P1p1p/4pR2/1PN1P3/P2Q3P/6P1/6K1 b - - 0 29,f8c8 d3d5 d7f7 d6c7 f7d5 e4d5,1630,en fe
Hv0zO,8/rp4pk/1Qn1r1p1/6Pp/1P5P/5K2/pP6/3R3R w - - 0 37,d1c1 c6e5 f3e4 e6b6,1618,ab en
GREDa,8/8/7p/4N1p1/3p1n2/Pk3P1P/5KP1/8 w - - 2 46,e5f7 d4d3 f2e3 b3c2,1672,en ve
3cHz9,8/3k1p2/3p3P/8/5P2/1q1P4/3R4/1K5R w - - 2 40,b1c1 b3c3 d2c2 c3a1 c1d2 a1h1,1640,en sp
B8gJx,r4rk1/pp4np/2p1p1p1/3p4/2P2P2/1P2P2B/P2PKN1q/3Q2R1 b - - 0 29,e6e5 g1g2 h2g2 h3g2,1658,ge
I1vN8,5rk1/3R1ppp/3p3b/2P1p3/3q2B1/1Q5P/3r1PP1/5R1K b - - 0 28,d4c5 b3f7 f8f7 d7d8 f7f8 g4e6 g8h8 d8f8,1636,al gr mt op
182fa,2k1r3/ppp2ppp/3b1p2/8/3n4/2P2q2/PPQ1B2P/R3KR2 w Q - 0 19,c3d4 d6b4 e1d1 f3f1 e2f1 e8e1,1627,al fe mt op
FsvYv,8/6R1/7p/4p1PP/2pb1p2/5r2/1p4k1/1K1R4 b - - 3 44,f3f1 g5h6 g2f2 d1f1,1632,ab en
HuMdz,6k1/1p1r2p1/pPb3Rp/3p4/5B2/4PP2/P6P/5K2 b - - 0 46,g8f7 g6c6 b7c6 f4c7,1651,en op ve
8Sn3n,4r3/4r1p1/p3k1N1/1p1p4/3P3P/2P5/PP1K4/5R2 b - - 4 32,e7f7 f1e1 e6f6 e1e8,1617,en sp
DNFT5,rnQ5/kpp3p1/p2q3p/3p4/P7/8/1PN2PPP/R4RK1 w - - 1 24,b2b4 b8d7 c8a8 a7a8,1674,ge
49Wk2,3r3k/3Nbppp/4p3/4P3/2Q1K2n/2PR1R2/6qP/8 b - - 3 33,d8d7 c4c8 e7d8 c8d8 d7d8 d3d8,1619,ga gr mt
Kwaei,r2r2k1/1p3p2/pb2bqp1/4p3/2B1Q3/P1P5/1P3PPP/R1B2RK1 w - - 4 20,c4e6 f6f2 f1f2 d8d1 e4e1 d1e1,1698,fe mt op
9eTSY,6k1/5rp1/pp4p1/2b3P1/2Q5/5q1P/PP3P2/R1B2RK1 w - - 2 24,c4g4 c5f2 g1h2 f2g3 g4g3 f3f1,1675,ab
1HMCu,8/P6R/2k3p1/5p2/r7/5P2/2p2PK1/8 w - - 0 46,h7h1 a4a7 h1c1 a7a2,1608,en ve
IkvQG,1Q6/p7/1p3kpp/3p4/3p4/3P2PK/P3q2P/8 b - - 4 33,h6h5 b8f8 f6e6 f8e8 e6d6 e8e2,1655,en sp
7arlD,2r1nrk1/1p3p1p/3p1Ppq/p2Pp1R1/4PP2/1P1Q4/PK2B2P/6R1 b - - 0 29,e5f4 g5h5 h6h5 e2h5,1613,fe ge
AQ424,r4rk1/p2nQppp/1pp2p2/q7/3P1B2/2P2NP1/1P1K1P2/4R3 b - - 0 22,d7b8 e7f8 g8f8 f4d6 f8g8 e1e8,1685,al gr mt op
5Su8n,8/8/1kPp3p/N3b1p1/1K1pPp2/1P3P1P/6P1/8 w - - 0 42,b4c4 b6a5 c6c7 d6d5 c4d5 e5c7 d5d4 a5b4 e4e5 b4b3,1625,ab en
5omNF,r1r5/ppBk1pQb/q3p2p/1N1p4/6P1/1P6/P4P1P/2n2RK1 b - - 0 27,a6b5 g7f7 d7c6 f1c1,1602,ga
GEpvf,8/p2k3p/1p2pp2/8/P1N3K1/1P1n4/6PP/8 b - - 2 27,d3e5 c4e5 f6e5 g4f3,1603,en ve
4ulp3,r5k1/pp1b2p1/2p5/3p2q1/4P3/2PBR3/PPPK3Q/8 b - - 1 25,d5e4 d3c4 g8f8 h2h8 f8e7 h8a8,1654,en sp
LUjSH,r1bq1rk1/2ppnpbp/p1n3p1/1p4B1/3NP3/1BP5/PP3PPP/RN1Q1RK1 b - - 3 10,h7h6 d4c6 d7c6 d1d8 f8d8 g5e7,1606,ab ge
Lhg4z,5rk1/1RQ3b1/p6p/2NP4/2P1p1P1/P7/5BPP/5q1K w - - 1 37,f2g1 f1g1 h1g1 g7d4 g1h1 f8f1,1656,al gr mt op
3oL2k,r1b2rk1/p3bppp/6n1/1ppNP2n/8/4BN1P/PPPqB1P1/R3K2R w KQ - 0 16,e1d2 f8d8 d2e1 d8d5,1654,fe
8cWyH,r2r2k1/pp2p1bp/2n2p2/1B4p1/2p1P3/P4PB1/1P3P1P/R2R2K1 b - - 3 21,c6a5 d1d8 a8d8 g3c7 d8c8 c7a5,1627,ga
EAXde,8/5k2/8/3KP2p/7p/8/7P/8 b - - 2 50,h4h3 d5d6 f7f8 d6d7,1628,en ve
FtE09,1r3rk1/p1p2ppp/1bbp1q2/8/1P6/2P1BP2/P2N1P1P/R2Q1R1K b - - 6 22,f6c3 a1c1 c3e5 c1c6 b6e3 f2e3,1686,sp
B1iGq,2r1k3/1b2bp1p/p5p1/2Pp4/PP6/4PP1q/2Q1KP2/2R4R b - - 3 28,h3g2 c1g1 g2g1 h1g1,1684,ge
0WFad,4r2k/p6p/1pQ3p1/1P3pq1/3Pr3/1B6/6PP/2RR2K1 w - - 5 29,d4d5 g5e3 g1h1 e3e1 d1e1 e4e1 c1e1 e8e1,1642,ga gr mt op
DLlQT,8/1pR2nkp/p2p1pr1/3qp3/8/5P1Q/PP6/6RK b - - 5 41,d5a5 c7f7 g7f7 h3h7,1678,al en
8uND9,r1b1k2r/pp4p1/n1pp1p2/2bPp3/2P1P1q1/P1N2NPp/1P1BBP2/R2Q1RK1 w kq - 0 15,f3h2 g4g3 g1h1 g3g2,1602,fe mt
DNDag,4r3/4r2k/p3P2p/1p3R2/8/P2Q3P/2P3PK/4q3 b - - 1 33,e7e6 f5f7 h7g8 d3h7,1606,ab en mt
IQ33z,8/5r2/8/3N4/6k1/8/4KP2/8 b - - 15 83,f7f5 d5e3 g4g5 e3f5 g5f5 e2f3,1642,en ga ve
E2JVY,r5k1/pp3pbp/2p3p1/8/2P3qP/BP4P1/P3bPB1/2RQ2K1 w - - 3 22,d1d6 g7f8 d6d2 f8a3,1621,sp
FcbB3,4rrk1/1p3pp1/p2p1n1p/2pP4/2RqPP2/1P1B1R2/P5PP/4Q2K b - - 1 24,d4b2 f3f2 b2a3 c4a4 a3a4 b3a4,1662,ge
9pnHx,4rrk1/pp4pp/2p1b1p1/4R3/3q4/PQ6/1PP2PPP/4R1K1 w - - 0 21,e5e6 d4f2 g1h1 f2f1 e1f1 f8f1,1654,en gr mt op
GukdE,6k1/1p3np1/1b3pp1/2qrp3/p7/2P2N1P/PPQ2PPB/5RK1 w - - 0 29,c2g6 c5f2 g1h1 f2f1,1608,al
CBMQI,2r4k/4q1p1/4pp1p/3p4/3P1Q1P/2P1R3/2r2PP1/4R1K1 b - - 3 32,c8c6 f4b8 h8h7 b8b1,1602,en fe
CZV3l,6k1/1b3p1p/1P4p1/4B3/4P3/2p4P/rb3PP1/1R1B2K1 w - - 2 34,f2f3 c3c2 d1c2 b2e5,1639,ab en
I7wIO,8/8/1R6/2pbk3/8/1pK5/8/8 w - - 2 70,b6b3 d5b3 c3b3 e5d4 b3c2 d4c4,1646,en ve
Hq9uP,r1bqk2r/pp3p2/4p3/3pP1bp/2pP2n1/2P1PQP1/PPB5/R1B1KN1R b KQkq - 1 15,c8d7 f3g4 h5g4 h1h8 e8e7 h8d8,1622,sp
H8kC5,r4r2/p3ppkp/3p2p1/q1p5/2P1P1PP/5Q2/PP3PK1/1R3R2 b - - 0 22,a5a2 f3c3 f7f6 b1a1 a2a1 f1a1,1688,en ge
KMvpr,3R4/p3Q1pk/1p3p1p/2p3q1/4P3/5P2/4b1PP/6K1 w - - 3 44,e7e6 g5e3 g1h1 e3c1 d8d1 c1d1,1672,en gr mt
L1sG9,1r4k1/5ppp/4b3/qp6/1RrPN3/4PP2/1Q4PP/1R4K1 w - - 3 27,b4b5 b8b5 b2b5 c4c1 b1c1 a5b5,1604,al
BNr1W,6kb/3Qpr1p/1qnR2pP/8/p7/1p6/PPP2PP1/2K1R3 b - - 0 25,b3a2 d7e8 f7f8 d6g6 h8g7 g6g7 g8h8 e8f8,1605,al fe mt
Goeqn,2rq1rk1/3nbppp/p3p3/3bN3/3PNP2/3Q4/P1B2PPP/R4RK1 b - - 4 18,d7e5 e4f6 g8h8 d3h7,1692,ab mt
0X6Gw,r5k1/p5bp/1B4p1/1P2p3/4P3/2q5/4Q1PP/R5K1 w - - 0 28,a1a7 a8a7 b6a7 c3a1 g1f2 a1a7,1669,en ga
MUsb6,rnb2rk1/ppbq1ppp/8/8/3pp3/3P1NB1/PPP1BPPP/R2QR1K1 w - - 2 14,g3c7 e4f3 c7b8 f3e2 d1e2 a8b8 e2e5 b8a8,1674,ve
MG6ZD,5k2/7p/6p1/1bbN4/8/4NKP1/PP2r2P/7R w - - 0 30,a2a4 e2e3 d5e3 b5c6 f3e2 c6h1,1673,en op sp
H6HJy,r2q1k1r/pQp1npp1/3p1n1p/1B5b/3bP3/1N6/PP3PPP/RNB2RK1 b - - 1 13,d4e5 f2f4 a8b8 b7a6 f6e4 f4e5,1613,ge
7Nz56,2k4r/ppp5/2q3bb/3Nn2p/5P1P/8/PPPRB3/1K1R4 b - - 3 23,h8e8 d5e7 c8b8 d2d8 e8d8 d1d8,1638,gr mt
HXkYv,3r2k1/2QP1ppp/1p1qp3/8/8/8/5PPP/2R3K1 b - - 4 30,d6e7 c7d8 e7d8 c1c8 g8f8 c8d8,1654,al en fe op
3qRMk,6k1/pp1nNrb1/4Q2p/8/7N/8/PP1K4/q7 b - - 4 30,g8f8 h4g6 f8e8 e7c6 f7e7 e6e7,1634,ab mt
GQZhw,r4Nk1/pp4p1/7p/n6Q/8/4R3/Pq2K1PP/7R w - - 0 29,e2f3 a8f8 f3g3 b2f2 g3h3 f2e3,1621,ga
ElMCn,r4r2/p4p2/1p2pp2/7k/1PPq4/7Q/3p1PPP/3R2K1 b - - 5 24,d4h4 g2g4 h5g6 h3h4 f8h8 h4g3,1693,al en ve
2pxZh,7r/5pp1/NR1p4/P1p1bP2/2Pp2P1/3Pk2P/6K1/8 w - - 3 43,b6b3 h8a8 a6c7 a8a5,1683,en sp
DLl7d,r1b3k1/ppp2pq1/2nprnp1/4p3/4PP1Q/2PP2PP/PP1N2BN/R4RK1 w - - 3 18,f4f5 g6g5 h4g4 f6g4,1643,ge
5RPfb,2r1kr2/pp3pR1/5p2/3p3Q/3P4/4qPNP/PPK1p3/4R3 w - - 1 33,c2b1 e3d3 b1a1 d3d1 e1d1 e2d1q,1664,gr mt
KhGnG,5rk1/1pp2pp1/p1b5/4p1RN/2Pr4/P7/1P4PP/5RK1 b - - 0 30,d4d2 h5f6 g8h8 g5h5,1693,en fe mt
Cciwz,r1bqk1r1/pp3p2/2n1P3/5pNp/1b1p1Q2/2N5/PP1B1PPP/R3R1K1 b q - 0 15,d8g5 e6f7 e8f7 f4c7 g5e7 e1e7,1697,ab al
MpOiS,5k2/R7/1p2KPn1/2p5/4P3/8/5r2/8 b - - 0 48,f8g8 a7g7 g8f8 g7g6,1663,en ga
CigjD,7k/ppr3r1/q3pB2/2p1Pn2/3P2Q1/PP6/3R1PK1/R7 w - - 0 31,f6g7 c7g7 a1h1 h8g8,1616,fe ve
KCFk9,1r2k2r/4pp1p/3p2p1/p6P/1nP1P3/q3B3/1Q6/NK1R3R b k - 2 24,a3e3 b2h8 e8d7 h8b8 e3e4 b1b2,1694,sp ve
6hDtG,r1b2rk1/pp2qppp/3p3n/2p1p1NQ/2B1Pn1P/2PP4/PP3PP1/R1B1K2R w KQ - 2 12,c1f4 c8g4 h5g4 h6g4,1641,ge
KqWBv,rn3rk1/pp2Rppp/2p5/8/3q4/3B1Q2/P4PPP/R1B3K1 b - - 0 16,d4a1 f3f7 f8f7 e7e8 f7f8 d3c4 g8h8 e8f8,1692,al gr mt op
24Hlb,2rr4/p7/5qkp/2NB1np1/P2PP3/3Q4/5P1P/1R4K1 b - - 0 36,f5d4 e4e5 f6f5 d5e4,1686,ab fe
0hd80,4r1k1/p3bppp/5n2/5Q2/3B3N/1P4P1/P3qP1P/2R3K1 w - - 1 26,c1c8 e2d1 g1g2 d1d4,1601,ga
1W0qL,1R6/8/8/8/8/1k1K4/8/r7 b - - 26 44,b3a2 d3c2 a2a3 b8a8 a3b4 a8a1,1674,en sp
9jpXO,r3k2r/1p1nqppp/2pp1n2/p3p3/2B1P3/3PBQ1P/PPP2PP1/R3K2R w KQkq - 0 11,e1g1 b7b5 c4b3 a5a4 c2c3 a4b3,1641,ge
1ADWs,2r1k2r/pp2n1pp/5p2/1b6/q2nP3/3Q1N2/PP3PPP/1K1R1B1R w k - 2 18,d3d4 a4c2 b1a1 c2c1 d1c1 c8c1,1601,gr mt op
L5ZVZ,5r1k/ppqn2pp/2p1Q3/3p4/3P1b2/1NP2N1P/PP4P1/5RK1 w - - 4 20,f3e5 f4e3 g1h2 f8f1,1680,ab al
LKyNj,2k1r3/1bp3p1/p1q2p2/1pPp4/3r1PP1/PP4N1/5RQP/2KR4 w - - 0 29,d1d4 c6c5 f2c2 c5d4,1649,ga
Ms9fo,8/8/4k3/p1p1pN1P/5b2/PP1K4/8/8 w - - 5 49,h5h6 e6f5 h6h7 e5e4 d3e2 f4e5,1606,en ve
LfrB6,2k1r1r1/Qpp5/3p4/1q1P1P1p/6b1/2B5/PPP2N2/2K3R1 b - - 0 28,g4f5 g1g8 b5f1 f2d1 e8g8 a7a8 c8d7 a8g8,1673,sp
JV9hr,r4rk1/pp2ppbp/2b2np1/1B2P3/8/2N5/PPP3PP/R1BR3K b - - 0 13,f6h5 b5c6 b7c6 g2g4 g7e5 g4h5,1615,ge
HQUdJ,rn3rk1/p3Qppp/1pp3q1/3p4/3P2N1/2P3B1/P4PPP/4RRK1 b - - 0 20,g6g4 e7f8 g8f8 g3d6 f8g8 e1e8,1627,al gr mt op
E9lek,2rq2k1/R4rp1/R4p1p/4pP2/3pQ3/3P3P/2P3PK/8 b - - 0 29,c8c2 a7a8 c2c8 a8c8 d8c8 a6a8 c8a8 e4a8,1690,en fe
6nCNr,2k4r/1b6/p1q1pQ2/1p2P3/3p3p/P2B3P/2P2Rr1/3R3K w - - 0 35,f6h8 g2g8 h1h2 g8h8,1675,ab
CGLty,1rb5/ppN1b1kp/3pB3/2p3p1/2P2r2/4K3/PP3P1P/R6R b - - 5 24,g7f6 e6c8 b8c8 c7d5 f6e6 d5f4,1680,ga
MSUId,r4kr1/p1p2p2/1pNp4/2nP1Np1/2PQp3/4P1P1/q4PK1/5R2 b - - 0 25,a2e2 d4f6 e2f3 g2g1,1688,ve
8eTD6,2r4k/1p4p1/1R4p1/3Q2Pp/4BP2/P3K1q1/1P2P3/8 w - - 5 30,e4f3 g3g1 e3d3 g1b6,1649,en sp
1vNIA,r4rk1/p1b1qpp1/2p2n1p/1p1ppQ2/4P3/1B1PB2P/PPP2PP1/4RRK1 w - - 3 17,f2f4 g7g6 f5e5 c7e5,1688,ge
9aVfQ,5r2/p5kp/4p1p1/2p5/2Pn4/2N4Q/PP3qPP/6RK w - - 2 26,c3e4 f2g1 h1g1 d4e2 g1h1 f8f1,1628,al en gr mt op
JfB6D,3kb1R1/p1p1r3/Pp1p3p/1B3R2/4P3/3P3P/6PK/1q6 b - - 2 28,e7e5 f5e5 b1b5 e5b5,1684,en fe
JBRXA,2kr1bnr/pppb1q2/3p3p/4n1p1/3B1p2/2N2NP1/PPP1QP1P/R3KB1R b KQ - 1 14,d7g4 f3e5 d6e5 e2g4 c8b8 d4e5,1628,ab
GnOJZ,8/8/p4kbp/6p1/3N4/6P1/PP4QP/4q1NK w - - 11 43,g2e2 g6e4 d4f3 e1e2 g1e2 e4f3 h1g1 f3e2,1610,al en ga
37koF,8/4k3/P6p/6p1/K4p2/3R4/8/5r2 b - - 4 52,f1b1 a6a7 b1a1 d3a3,1603,en ve
Bm4JK,8/8/1p6/1P5p/2Pb3P/5pk1/8/4BK2 b - - 3 54,g3g4 e1f2 d4e5 f2b6,1614,en sp
BYxsN,8/7R/5kpp/4pp2/7P/6P1/5PK1/3r4 w - - 0 33,h7h6 f6g7 h6h5 g6h5,1643,en ge
BoavP,5r1k/p5bp/6p1/8/8/5Q2/PPq3PP/R1BR2K1 w - - 1 26,f3b3 c2f2 g1h1 f2f1 d1f1 f8f1,1692,gr mt op
DssDO,1krr4/pp3p2/7p/4Ppp1/3p4/2P1Q1P1/qPK2PP1/R6R w - - 0 26,e3d4 a2a1 h1a1 d8d4,1627,en fe
I2lrM,4rrk1/pp1q1ppp/2pb2b1/5N2/2BP4/7Q/PPP3PP/4RRK1 b - - 5 18,e8e1 f5h6 g7h6 h3d7,1605,ab
J6xiw,rnb2b1r/2p1kPp1/p4n1p/4N3/2p5/2N5/PPP2PPP/R1BR2K1 b - - 1 12,b8d7 e5g6 e7f7 g6h8,1664,ga
G3tlZ,8/5p2/8/6P1/2pk4/8/2PK4/8 w - - 2 49,c2c3 d4e4 d2e2 e4f4,1649,en ve
KR5Sg,5rk1/1bpQ1ppp/1p3qn1/3Pp3/4P3/5NPB/1P3P1P/R5K1 w - - 1 19,h3g4 b7c8 d7c7 c8g4,1648,sp
Jdj1u,r4rk1/pp2bppp/nqp1bn2/3p4/2P2B2/PNNP4/1P2BPPP/2RQR1K1 b - - 2 13,a8d8 c3a4 d5c4 a4b6,1689,ge
ACchs,2krr3/pp1nRpp1/7p/2p4q/8/5NQ1/PP3PP1/K2R4 w - - 2 27,d1d7 h5h1 f3e1 h1e1 e7e1 e8e1 d7d1 e1d1,1640,gr mt
AckWD,2kr3r/1p4p1/p1qP1np1/Q4p2/6P1/3R3P/2P2B2/1K5R b - - 1 27,d8d6 d3c3 f6e4 c3c6,1657,fe
Frb7L,5r2/7p/1p4qk/2p1Q3/2Pp4/5pp1/PPP2PPP/4R1K1 w - - 0 30,e5e6 g3f2 g1f2 f3g2 f2g1 f8f1,1680,ab en
JrbeN,r1b1nrk1/1p2bp2/p1n4p/3Q2p1/3N4/P1q1P1BP/4BPP1/R1R3K1 b - - 1 18,c3a5 d4c6 a5d5 c6e7 g8h7 e7d5,1680,ga op
1ssQV,8/7p/2k3p1/P2p4/1b1K2P1/1N5P/8/8 b - - 2 39,c6b5 d4d5 b4e1 d5e6,1603,en ve
HG6ZU,5rkq/1pp1r3/p7/6Q1/3P2P1/2P4P/PP6/2K2R2 b - - 4 32,e7g7 f1f8 g8f8 g5d8 f8f7 d8h8,1605,al en sp
JJfXL,r3k2r/pp3pp1/2p1pn2/3pq3/5P2/3Q4/PPP1B1PP/R4RK1 b kq - 0 17,e5b2 f1b1 b2b6 b1b6,1624,ge
KCSRk,3r3k/6p1/7p/8/8/3qBQ2/1P3PPP/R5K1 w - - 0 27,a1a8 d3b1 e3c1 b1c1 f3d1 c1d1,1690,en gr mt
F8eYd,2rr1k2/5ppQ/p3p2p/1p1R4/8/P4P2/1qB3PP/4R1K1 b - - 0 25,c8c2 h7h8 f8e7 h8d8,1651,en fe mt
93O0v,2r1r1k1/p5p1/1bb1R1np/8/8/1Q3NP1/1P3qBP/3R1N1K b - - 1 26,c6f3 e6e8 g8h7 b3g8,1698,ab mt
5wQXL,5rk1/pp3ppp/1b1r4/4n3/4qN2/1P2P1P1/P2PQ2P/R1B2RK1 w - - 5 22,c1b2 d6d2 e2d2 b6e3 d2e3 e4e3,1697,ga op
JP2Zm,6k1/5pbp/1P1p2p1/1B6/8/5P1P/2r2p1B/R5K1 w - - 0 28,g1f1 g7a1 b6b7 c2c1 f1f2 a1d4 f2e2 d4a7,1626,en ve
GcAVy,6R1/8/8/2p3p1/p1p1pk1p/P2b3P/3K2P1/8 b - - 7 48,d3f1 g8f8 f4g3 f8f1 g3g2 f1f5,1652,en sp
GpuZM,rr4k1/2pq1ppp/2p1bn2/2Qp4/3P4/2P3P1/P3PPBP/R1B2RK1 w - - 3 16,c1g5 b8b5 c5b5 c6b5,1668,ge
BMxRC,1k2r3/1Pp5/p5p1/7p/8/2N3PP/PPPqp1Q1/1K2R3 w - - 5 27,e1e2 d2e1 e2e1 e8e1 c3d1 e1d1,1608,en gr mt op
9zqQP,r1b2rk1/1p3p2/p2N2pp/4p1q1/4Pb2/2NQ4/PPP1BP1P/3RR1K1 w - - 1 21,g1h1 g5h4 d3g3 f4g3,1699,fe
BzzyE,r1b2r2/p1p1q1p1/2pk1p2/2bpnB1Q/8/2N5/PPP2PPP/R1B1R1K1 w - - 5 17,f5c8 e5f3 g2f3 e7e1 g1g2 e1f2,1601,ab
GKvjT,2r2bk1/1pq2p1p/p5p1/3BP3/3n1P2/1P4P1/3Q3P/R4RK1 w - - 0 23,a1c1 c7c1 f1c1 c8c1 d2c1 d4e2 g1f2 e2c1,1675,al ga op
0RO5e,8/5kpp/1P6/2KP1p2/5P2/B4b2/7P/4r3 b - - 0 36,f7e8 b6b7 e1b1 a3b4,1600,en ve
DNE4z,5r2/4b3/1k6/1Pp1p3/4P1B1/2P1QK2/1B3P2/3r4 w - - 1 35,f3g3 d1g1 g3h2 g1g4 e3h6 f8f6,1683,al en sp
4fWBx,rn2kr2/p3pp2/3p2p1/3Q4/q1P3P1/1p6/1P3P1P/1NK2B1R b q - 0 21,a4c6 f1g2 c6d5 g2d5 b8d7 d5a8,1669,ge
GnChW,7k/p3r1pp/5p2/3p3Q/PqPPbP2/5N2/1r3RPP/4R1K1 b - - 1 25,e4f3 h5e8 e7e8 e1e8 b4f8 e8f8,1679,gr mt op
C5ZMQ,4nrk1/4bppp/p3p2B/1q2P3/4N3/5PQP/1r3P2/3R1RK1 b - - 3 29,a6a5 e4f6 e7f6 e5f6,1670,fe
ELXVP,6k1/1p1br1p1/pb2pr1p/3p4/6B1/2P2N2/PP3PPP/3RR1K1 w - - 8 22,d1d5 e6d5 e1e7 d7g4,1663,ab
M4xor,4rk2/6pp/R3P3/1pp4n/3pP3/1P1Pq2P/2P1N1P1/3Q2K1 w - - 1 21,g1h1 e3e2 d1e2 h5g3 h1g1 g3e2,1615,al en ga op
AIPDF,8/8/5p2/6kP/6P1/5K2/7R/6r1 b - - 35 60,g1g4 h5h6 g4f4 f3e3 f4a4 h6h7,1652,en ve
5xn39,5rk1/p2Q1pp1/1qp5/8/2p1PP2/2P5/PP4PP/3R2K1 w - - 2 27,d7d4 f8d8 d4b6 d8d1 g1f2 a7b6,1614,en fe op sp
4O6NV,r4k2/pp2q1bQ/2p1br1N/3p2p1/3P1p2/2P4P/PPB2RP1/5RK1 w - - 1 30,h6f5 e6f5 c2f5 f6h6 h7h6 g7h6,1645,ge
3cLeB,4r1k1/1Q3ppp/1p3q2/4p1b1/1P2B3/3P4/2r2PPP/R4RK1 w - - 0 23,a1a6 f6f2 f1f2 c2c1 f2f1 g5e3 g1h1 c1f1,1690,al gr mt op
0EYL8,rn3rk1/ppp1nppp/4p3/4N3/2PPNq2/8/PPQ1b3/1K2R2R b - - 3 16,e2f3 e4f6 g7f6 c2h7,1653,ab mt op
1ZwJS,6Q1/k7/P7/7K/4P2P/8/5b2/2q5 b - - 0 53,a7a6 g8a2 a6b5 a2f2,1606,en ga
5jCMG,4r1k1/1pp3p1/p5Qp/3P4/6P1/PB5P/1P3PK1/4q3 b - - 6 29,e1e4 g6e4 e8e4 d5d6 g8f8 d6c7 e4e8 b3e6,1649,ab en ve
KKh74,4k3/p3n2r/3q4/Q6P/2BPn3/2p1P3/Pr6/2KR1R2 b - - 3 28,d6b8 a5a4 e8d8 f1f8 d8c7 f8b8,1656,sp
M7v6H,8/1p4p1/p1p3p1/2P1k1Pp/PPK1Pn1P/r7/8/3R1B2 b - - 20 48,a3a4 c4b3 a4b4 b3b4,1668,en ge
GSZgq,6k1/Rb1r1ppp/2B1p3/1p6/2p4P/4PQP1/1q3P2/6K1 b - - 0 23,b7c6 a7a8 c6a8 f3a8 d7d8 a8d8,1667,en gr mt op
HgPVZ,r2r1bk1/pbq2pp1/4p2p/3nP2N/3B3Q/2P3R1/PP3PPP/R5K1 b - - 1 25,c7e7 h5f6 d5f6 e5f6,1612,fe
JVsUE,3r4/p4rkP/1p6/2p1Q3/8/3p2PK/P7/8 b - - 2 68,g7h7 e5h5 h7g8 h5g5 f7g7 g5d8,1619,en ga
6Fj1J,8/p7/Pp6/1P1p4/2k3K1/6P1/7P/8 w - - 0 57,h2h4 d5d4 h4h5 d4d3 g4f3 c4c3,1611,en ve
JJqHY,6R1/6P1/1k2p2p/p2pP3/6r1/KP6/8/8 b - - 0 44,b6c7 g8a8 g4g7 a8a7 c7c6 a7g7,1628,en sp
LZEjF,r3r1k1/pp2np1p/6qB/5p2/3pP2Q/6PB/PP5P/5RK1 b - - 0 27,f5e4 f1f6 e7d5 f6g6,1685,ge
3y9Pg,5k2/p1p1b3/4Q1p1/1p2p2P/8/2P1PP2/PP2qP2/1KRr4 w - - 13 38,h5g6 e2d3 b1a1 d1c1,1636,al en gr mt
FHJ6L,r1b1r1k1/1p2bp1p/p1p3pB/4q3/2B1p3/6Q1/PPP2PPP/3RR1K1 b - - 1 18,e7f8 g3e5 e8e5 d1d8,1656,fe
6jNDj,2k5/1pp3P1/p1p4p/3bB1b1/6P1/P1P3RK/1P3r2/8 b - - 5 35,f2b2 c3c4 d5c4 e5b2,1606,ab en
CnPL1,6rr/1kp5/1p2p3/pNp2n2/P1P4p/6qP/1PQ1R1P1/3R2K1 w - - 0 26,e2e6 f5e3 e6e3 g3e3,1653,ga
9cPNl,8/6Q1/8/5pp1/4k3/6KP/8/3q4 w - - 12 45,g7g5 d1g1 g3h4 g1g5 h4g5 f5f4,1610,en ve
JgPpY,3r2k1/2q2pPp/p4b2/1p3Q2/8/P3B3/1PP3P1/5R1K b - - 2 26,f6b2 e3b6 c7c4 b6d8,1696,en sp
Fa1MY,r2q1rk1/1p3pp1/3pb2p/p1pNn2Q/P1B1P3/4R3/1PP2PPP/R5K1 w - - 1 17,c4a2 e6g4 h5g4 e5g4,1618,ge
4fufp,4r1k1/p3qpbp/bp4p1/6N1/6Q1/2P5/PPB3PP/3R2K1 w - - 5 23,c2b3 e7e3 g1h1 e3e1 d1e1 e8e1,1662,gr mt op
0aES0,r5k1/pp6/2p4b/2pPp2p/2P1P1b1/2N2rN1/PP5P/1K4RR b - - 3 21,h6e3 g3h5 e3g1 h1g1 g8f7 g1g4,1660,fe
0dIqG,r4rk1/2q1pp1p/2p1b1p1/8/pPP1N2Q/5R2/P5PP/3R3K b - - 0 24,e6c4 e4g5 h7h5 h4c4,1686,ab
IkndW,rnbq1rk1/4ppbp/pp1p1np1/8/P1BNP3/2P2N2/1P3PPP/R1BQ1RK1 b - - 1 10,f6e4 c4d5 a8a7 d5e4,1688,ga
5cA88,8/8/8/p1pR2p1/2P2q2/1P4k1/P2KR3/8 w - - 10 49,e2e3 g3f2 d5f5 f4f5,1620,en ve
9lVRR,8/5p2/5p1p/1R5P/2p2k1R/2r2P2/4r3/K7 b - - 4 39,f4f3 h4h3 f3g4 h3c3,1615,en sp
6F2S0,r1bk3r/1pp2pp1/p2p2q1/3Pp2p/BPPb4/P2P1Q2/R4PPP/2B2RK1 w - - 0 15,c1e3 c8g4 f3g3 h5h4 g3g4 g6g4,1687,ge
41D3a,5r2/1Npk1qp1/2n4p/1Q1pr3/3R4/8/PPP3PP/4R1K1 w - - 1 28,e1e5 f7f2 g1h1 f2f1 b5f1 f8f1,1608,ga gr mt
32fGT,1k1r4/pp3p2/4bn1p/2R3p1/1n6/4P2P/3N1PP1/4KB1R w K - 1 23,f1e2 d8d2 e1d2 f6e4,1698,al op
1S00Z,8/pppq1pkp/5rpr/3p1PQ1/3PP1R1/P1P2P1P/7K/4R3 b - - 3 29,d7b5 e4e5 f6f5 g5f5,1604,en fe
Leeig,q4k2/2p4p/1n2Q1pR/8/2pP1P2/1PP1K1P1/r5P1/8 w - - 4 34,h6h7 b6d5 e3f3 d5f6,1667,ab en
AEWRb,2Q5/6pk/3r3p/1P1P4/8/5PqP/8/4R2K w - - 3 49,c8f5 d6g6 f5g6 g3g6,1671,en ve
BDvBE,8/4k3/7p/4P3/r3KPP1/3N2R1/8/3r4 w - - 9 69,e4e3 d1d3 e3d3 a4a3 d3e4 a3g3,1619,al en op sp
L2Sl9,rn1qkbnr/pbp2ppp/4p3/3pN3/2pP4/2N1P3/PP3PPP/R1BQKB1R b KQkq - 1 6,f7f6 d1h5 g7g6 e5g6 h7g6 h5h8,1617,ge
HZr09,4r1k1/1Q3ppp/p7/2P5/1P1b4/5N2/1q3RPP/6K1 w - - 1 26,f3d4 e8e1 f2f1 b2d4 g1h1 e1f1,1636,al en gr mt
02fsg,6r1/1p1k3p/8/1p4p1/3b4/1P2N1B1/b1P3PP/4R1K1 b - - 5 22,a2b1 e1d1 d7e6 d1d4,1640,en fe ga
2zSX0,2r2r2/p4p1k/2p1p1pP/1p6/4N1Q1/4q3/PPP5/1K5R b - - 2 24,f7f6 g4e6 c8c7 e4f6 f8f6 e6e3,1640,ab en
Ds7oy,8/6p1/5p2/p2Pp2p/Pb5P/2B1PkP1/5P2/4K3 w - - 2 42,d5d6 b4c3 e1f1 c3b4 d6d7 b4e7,1647,en ve
Czguw,1k1r3r/p1p2p2/2q5/4p2Q/3pP3/3P2P1/PPP2RP1/R5K1 w - - 1 26,h5f7 c6h6 f2f3 h6h1 g1f2 h1a1,1698,en sp
D6d6J,8/ppp2k1p/2n1p1b1/4P1Q1/8/2P2q2/PP5P/4B1KR w - - 1 29,g5g3 g6e4 g3f3 e4f3 h2h3 f3h1,1686,en ge
CIiTb,2r2rk1/p5pp/bp2pqp1/4N3/3Pp1Q1/1P2P3/P4PPP/2R1R1K1 w - - 2 18,c1c8 f6f2 g1h1 f2e1,1688,ga gr mt
CuNhm,r4k1r/pppQ1ppp/1b3q2/4N3/4P3/2P5/PP3PPP/R3K2R w KQ - 3 16,d7f5 f6f5 e4f5 a8e8 e1c1 e8e5 d1d8 e5e8,1672,fe
JdmPk,8/p3qppk/1pb4p/4p3/2B1P2P/1N3PQ1/Pr6/3R2K1 b - - 0 30,b2a2 b3d4 e5d4 c4a2,1620,ab
AVrne,k1r5/1p6/p7/3B4/3P1p2/6qP/3Q4/3KR3 w - - 3 67,d5b7 a8b7 d2b4 b7a8,1694,en ve
ANJlR,r1bq3r/pppn2pp/3pk3/3Q4/1b6/2N5/PPP2PPP/R1B1K2R b KQ - 1 11,e6f6 c1g5 f6g6 g5d8,1614,sp
I421j,2r2k2/3Rnn1p/2P2p2/Np1p4/1P1P4/5N2/5PP1/6K1 w - - 0 38,c6c7 f8e8 d7e7 e8e7,1602,en ge
3GS4Q,5rk1/R4Qpp/3P4/1p6/2p4P/6q1/1r4B1/6RK b - - 1 35,f8f7 a7a8 f7f8 g2d5 g8h8 a8f8,1628,al en gr mt
Krm1g,4r3/Q4pk1/3R2p1/4q3/p7/1P6/P1P3PP/1K1Rr3 w - - 2 35,a7a4 e5d6 d1e1 e8e1,1642,en fe
4keNy,3r4/p4pkp/6p1/8/Q6P/2b1BP2/P1r1b1P1/4RK2 w - - 0 28,e1e2 d8d1 f1f2 c3e1 f2g1 e1g3 e2e1 d1e1,1601,ab en mt
88uVy,B3k2r/4bppp/p4n2/1p2p3/4P3/N6P/PP2n1P1/R1B2RK1 w k - 1 16,g1h1 e2g3 h1g1 e7c5 c1e3 c5e3,1658,ga
AeKQZ,r3k1nr/ppp1bppp/3q4/4n3/2B1P3/6Q1/PPP2PPP/RNB1K2R w KQkq - 0 9,g3g7 e7f6 c4b5 c7c6,1665,ve
58mh0,6Q1/4p3/2r2n2/2p5/6k1/8/5P2/6K1 b - - 1 50,g4f4 g8g3 f4e4 g3g2 e4d4 g2c6,1602,en sp
EB2wM,rq4k1/1b1Qbrpp/p3p3/2p2p2/1nP3n1/1PN2NP1/P3PPBP/B1R2RK1 w - - 1 17,d7e6 b7c8 e6f7 g8f7,1651,ge
Hq2YK,3Q4/p4pbk/6p1/4r2p/7P/2P5/PP2q1PR/R4K2 w - - 0 25,f1g1 e2e3 g1h1 e3e1 a1e1 e5e1,1608,en gr mt op
KtDZL,8/5pk1/3R2q1/8/5Qp1/7K/4r2P/8 w - - 0 50,f4g4 e2h2 h3g3 h2g2 g3g2 g6g4,1608,al en
Cyzk7,8/1Q3Rpk/p3qb1p/8/8/1P4BP/rr3PP1/5RK1 b - - 0 32,b2b3 f7f6 b3b7 f6e6,1640,fe
BQkY5,5rk1/pq3ppp/1ppr1n2/2nPp1B1/2P1P3/2PB2Q1/P4PPP/1R1R2K1 w - - 2 21,g5h6 f6h5 g3e5 d6h6,1632,ab
FhNtE,r3r3/1p1q1pkp/1p6/2p1pb2/3P2n1/2P3P1/P1B1QN1P/3RR1K1 b - - 0 31,a8a2 c2f5 a2e2 f5d7 e2e1 d1e1,1624,ga
6bVJx,r7/7p/1k4p1/4Rp2/3PpP1P/p3P3/K7/8 b - - 1 38,a8a5 e5a5 b6a5 a2a3 a5b5 a3b3,1683,en ve
Kaijf,7k/3p2p1/pp1N3p/8/3pR3/3K4/PPr2r2/R7 w - - 0 33,d3d4 f2d2 d4e3 d2d6,1616,en sp
EMXTQ,rnbq1rk1/p3ppbp/1p1p1np1/2p5/2BPP3/2P1BN2/PP3PPP/RN1QR1K1 b - - 5 8,f6e4 c4d5 e4f6 d5a8,1650,ga ge
Gf4B9,5rk1/pp2Qppp/6b1/8/3P2q1/5NB1/PP3P1P/4R1K1 b - - 0 22,g4f3 e7f8 g8f8 g3d6 f8g8 e1e8,1615,al en gr mt op
45OA3,r1bq1rk1/pp3ppp/1np5/8/3b4/1B3Q2/PP1N1PPP/R1B1R1K1 b - - 1 14,d8h4 f3f7 f8f7 e1e8,1699,fe mt op
JpdoH,4r1k1/p4ppp/1p2q3/2pb4/3bN3/1P1P2PQ/P1P2PBP/4R1K1 b - - 12 25,e6h3 e4f6 g7f6 e1e8 g8g7 g2h3,1619,ab
HbB2x,8/5qp1/7k/5ppP/6P1/5Q1K/8/8 w - - 1 43,g4f5 f7h5 h3g2 h5f3 g2f3 h6h5,1624,en ve
CvNxb,r1b2k1r/p1p2ppp/2Q5/8/1b1q4/6P1/P2BPP1P/R3K1NR w KQ - 1 13,d2b4 d4b4 e1f1 c8b7 c6c7 b7h1,1668,sp
BEaOD,6Q1/q7/p2kprp1/Pr1p3p/2p5/5P1P/RPP3P1/4R2K w - - 10 39,a2a1 b5b8 g8b8 a7b8,1618,en ge
3rCna,3r2k1/5pp1/5n1p/p1Qr3q/8/P1BR2R1/1P3PPP/6K1 w - - 0 30,d3d5 h5d1 d5d1 d8d1 c3e1 d1e1,1645,gr mt op
6hyZe,4r1k1/1p3pp1/p2p3p/2q1n3/8/5N1P/PP1Q1PP1/3R2K1 w - - 1 29,d2d6 e5f3 g2f3 e8e1 d1e1 c5d6,1600,al en
9Hdvx,2k5/ppp2p2/6b1/4q1Pp/1P3n2/P2P3P/2PQ1PB1/R5K1 w - - 0 26,a1e1 e5g5 e1e8 c8d7 d2f4 g5f4,1669,en fe
DhI7M,r5k1/p5p1/bp1p3p/n1pPq3/2P1N3/P1PB4/5QPP/5RK1 b - - 2 20,a6c4 f2f7 g8h8 f7f8 a8f8 f1f8 h8h7 e4g5,1649,ab mt op
EE5Yw,r1b1k2r/ppppqp2/2n2n2/6B1/1b1PP3/2N2Q2/PP3PPP/R3KB1R b KQkq - 2 11,c6d4 f3f6 b4c3 b2c3 e7f6 g5f6,1659,ga
9AREs,Qnkr4/1p3pp1/2q5/8/3B4/2P3p1/PP4r1/1K1R1R2 b - - 2 26,f7f6 d4a7 c8c7 d1d8 c6e4 b1a1,1699,ab ve
5ftuo,8/8/8/5P2/8/3k4/r7/3K1R2 w - - 3 97,d1e1 d3e3 e1d1 a2a1 d1c2 a1f1,1608,en sp
Bdsco,5b2/8/4PB1p/6p1/2k3P1/1p6/pK5P/8 b - - 1 51,c4b4 e6e7 f8e7 f6e7 b4c4 e7f8 c4d5 f8h6 a2a1q b2a1,1629,en ge
24Z96,3r3k/ppp3p1/4Q2p/3B2q1/8/3N4/PP3PPP/6K1 w - - 3 25,d5e4 g5c1 d3c1 d8d1,1649,en gr mt op
CR3qY,rnbqkb1r/pp2pppp/5n2/8/2Bp4/4P3/PP2NPPP/R1BQK1NR b KQkq - 1 6,d4e3 c4f7 e8f7 d1d8,1605,al
JwlAD,r1bqk2r/pp1n1ppp/8/2bp4/5B2/5N2/PP2PPPP/R2QKB1R w KQkq - 0 9,d1d5 d8a5 d5d2 c5b4 a2a3 b4d2,1632,fe
IrEBo,r2qr1k1/1p3p2/1n4p1/p2PPbPp/P2QN3/1p3N1P/1P4K1/2R1R3 b - - 2 25,b6d5 d4d5 d8d5 e4f6 g8f8 f6d5,1625,al ga op
7k41l,r1b1kb1r/1pq2ppp/p3pn2/8/2B2B2/2NQ4/PP4PP/R2R2K1 b kq - 5 14,e6e5 f4e5 f8c5 g1h1,1605,ve
B1B2q,r7/2K5/k7/8/8/8/1R6/8 b - - 11 59,a8a7 c7c6 a6a5 b2a2 a5b4 a2a7,1621,en sp ve
HnOE8,2kr3r/pp3ppp/2b1p3/3pP1q1/3P2P1/2PB1Q2/PP2K1P1/R6R b - - 2 17,f7f6 h1h5 g5h5 g4h5,1623,ge
Gs8UA,6k1/5pb1/3p4/2p2r2/1pPn3Q/1B6/P3qBPP/3R2K1 w - - 12 33,d1e1 e2e1 f2e1 d4e2 g1h1 f5f1,1669,gr mt op
7BNcu,3r1r2/pb2qkpR/4pp2/2p5/3p2N1/7Q/PPP2PPP/R5K1 b - - 5 26,b7e4 h3h5 e4g6 g4h6 f7e8 h5g6,1674,al fe
KmNdH,r1b2rk1/p1p2ppp/2pq4/8/2BPp1n1/2N3K1/PPP2PP1/R1BQ1R2 w - - 3 12,c1f4 d6g6 c3e4 g4e3 e4g5 e3d1,1694,ab
Iag25,2rqr1k1/1ppb1ppp/3p4/p1b1pP1n/2PnP3/2NP2PP/PP2N1B1/R1BQ1R1K w - - 3 14,e2d4 h5g3 h1h2 g3f1,1627,ga
GuaJU,7r/pp2b3/2p1p1kP/5p2/3P1Bn1/2PB4/PP6/2K3R1 b - - 1 28,g6f6 g1g4 f5g4 f4e5 f6f7 e5h8,1650,en op sp
4z4n8,6k1/3R2pp/8/b7/1pnK4/8/5PPP/8 b - - 1 39,c4b6 d7a7 b4b3 a7a5 b3b2 a5b5,1688,en ge
4xoAW,r3nr1k/5Ppp/p3B3/2p3Q1/2pp4/3P2R1/2q3PP/4R1K1 w - - 2 30,f7e8q c2f2 g1h1 f2e1,1697,ga gr mt
AYDcl,5r1k/p4Bpp/1p1p4/2p5/2Pq4/1P6/P5QP/5RK1 w - - 4 34,g2f2 f8f7 f2d4 f7f1 g1f1 c5d4,1628,en fe
2FY6P,r4r2/ppp1qppk/2n5/3pP1Nb/1b1p4/7P/PPPBQPP1/2KRR3 b - - 1 14,h7g6 e2d3 f7f5 e5f6,1646,ab
1IJG3,8/7p/3kbp2/p3p3/1pN1P1P1/1P1K3P/1P6/8 b - - 3 39,e6c4 d3c4 d6c6 h3h4,1646,en ve
H6ArE,r7/P7/k2K4/8/8/8/8/1R6 b - - 8 59,a6a7 d6c7 a7a6 b1a1 a6b5 a1a8,1630,en sp
J6QNB,r4rk1/p4pbp/4pqp1/2p1P3/1n3B2/N4Q2/PP1R2PP/3R3K b - - 0 23,f6f5 g2g4 f5f4 f3f4,1606,ge
IYNG9,1k3r2/pp4b1/2p5/2Q5/P4q2/1P4pB/8/3R2K1 b - - 1 32,f4f3 c5d6 b8a8 d6d8 f8d8 d1d8,1619,en gr mt op
1q27x,N2k2r1/pp1bnp1p/3p2q1/4b3/3nP3/2PB1P1P/PP3B2/R2Q1K1R w - - 3 19,h1g1 d7h3 f1e1 g6g1 f2g1 g8g1,1633,al
BX1pU,r3kbnr/pp1bpppp/2n5/3R1q2/Q1P5/5N2/PP3PPP/RNB3K1 b kq - 5 12,f5g6 d5d7 e8d7 f3e5 d7c8 e5g6,1673,al fe op
EKo5D,r3k1r1/1bp1qp2/4p2Q/p7/Pn1P2N1/1B5P/5PP1/2R2RK1 w q - 3 24,g4f6 e7f6 h6f6 g8g2 g1h1 g2g6,1662,ab op
EDSSY,3r1rk1/5pbp/p3b1p1/1pp4n/2Pp4/PP1PqN1P/1BQ1N1B1/R4R1K w - - 4 21,b2c1 e3e2 c2e2 h5g3 h1h2 g3e2,1631,al ga op
KxKIM,4K3/4RP2/1kr1N3/8/p7/8/8/6r1 b - - 1 68,a4a3 f7f8q c6c8 e6d8 c8d8 e8d8,1639,en ve
LCL4o,r6r/1b3pkP/1p2p3/4P1q1/p2Pp3/2P1P3/PP2Q1P1/2KR3R w - - 2 22,d1f1 b7a6 e2f2 a6f1,1654,sp
5PT3A,r4rk1/1Qpq1ppp/p1n1bn2/3p4/3P1B2/2PBPN2/P4PPP/2R2RK1 w - - 3 15,f4g5 f8b8 b7a8 b8a8,1631,ge
Ev8ZJ,1Q6/8/4q1k1/5p2/1P4p1/P5P1/3r1rPP/5RK1 w - - 0 40,f1f2 d2d1 f2f1 e6e3 g1h1 d1f1,1680,al en gr mt
7I8s3,3qk2r/1p5p/4pp2/pQ1p4/8/bP3N2/5PPP/2R3K1 b k - 0 22,d8d7 c1c8 e8e7 b5d7 e7d7 c8h8,1619,en fe
JC3WS,2kr2r1/1p3p1p/pQn5/3pPpq1/8/2P3BP/PP3PP1/2R2R1K w - - 1 23,b6e3 g5e3 f2e3 g8g3,1660,ab
EFPu2,3r4/1p3p2/5kpp/8/1n3P2/RN4P1/P6P/K1Rr4 w - - 1 41,a1b2 b4d3 b2c2 d3c1,1642,en ga
JEu7R,8/8/5R1p/2B3p1/P2P2P1/3n2kP/r7/6K1 w - - 5 46,c5d6 d3f4 f6f4 g5f4,1681,en ve
J698C,1k5r/ppp3q1/3b4/5Q2/8/6P1/PP3PP1/2R1R1K1 w - - 3 27,e1e4 g7h6 f2f4 h6h1 g1f2 h1c1,1645,en sp
38HbQ,r4rk1/p1p1npbp/1p3np1/3p2N1/3P4/2P2N2/PP3PPP/R1B2RK1 w - - 8 14,h2h3 h7h6 h3h4 h6g5,1609,ge
AA86L,2kr4/pppN4/8/6p1/3P4/8/Pq4PP/4RQ1K b - - 0 29,d8d7 e1e8 d7d8 f1f5 c8b8 e8d8,1602,al en fe gr mt
GzQxa,r2qk2r/ppp2ppp/2nbb3/3Q4/2P3n1/P3PN2/1P3PPP/RNB1KB1R w KQkq - 1 9,d5d1 g4f2 e1f2 d6g3 h2g3 d8d1,1673,ab al op
AaroW,2q4k/p4Bbn/1p6/4p3/n3P3/P4P2/QPr3PP/3R1RK1 w - - 3 27,d1d6 c8c5 g1h1 c5d6,1693,ga
MfWBx,8/p4p2/4p2k/2b1P1p1/2Bq4/1P4PK/4Q2P/8 w - - 2 39,c4d3 g5g4 e2g4 d4d3 g4f4 h6g7,1629,al en ve
KV5f9,2rq1rk1/5p2/5npp/p1Q5/1nPB4/1P4PP/2P3P1/RB2R1K1 w - - 1 28,c5e5 f8e8 e5f6 e8e1 g1f2 d8f6,1645,sp
D9jU0,5r1k/4q1p1/pp1p1b2/2pPpRBP/P1P1P3/8/1P4K1/5R2 b - - 0 35,f6g5 f5f8 h8h7 f1f7 e7f7 f8f7,1681,en ge
BPlZr,4q3/5k2/2p5/5pQ1/1BpPr1p1/P1P5/2b2PPP/1R2NK2 w - - 3 30,b1c1 e4e1 c1e1 c2d3 e1e2 e8e2 f1g1 e2d1,1628,gr mt op
B2uV9,5rk1/4ppbp/3p2p1/qb1P4/1Rn1PP2/5NP1/4NQBP/rR5K w - - 3 26,b4b5 a5b5 b1a1 g7a1,1640,fe
9Hw0t,8/4k2p/R2B2p1/4Pp2/3p1b2/3P2rP/5K2/8 b - - 3 37,e7d7 e5e6 d7e6 d6f4,1668,ab en
GoGD9,r2qk1nr/pp3pbp/2npb1p1/3N4/3P4/4BN2/PP3PPP/R2QKB1R w KQkq - 4 11,f1c4 e6d5 c4d5 d8a5 e3d2 a5d5,1662,ga
4sIzN,1r3rk1/p1p2pp1/2bq3p/2R2P1Q/2Pp4/3B2R1/P1P3PP/6K1 w - - 1 23,g3g7 g8g7 h5g4 g7h8,1603,ve
EuKTP,1R6/1p5p/p1p3r1/2Pk1p2/1P2pP1b/4B2P/P5P1/5K2 b - - 2 33,g6g3 e3f2 g3a3 f2h4,1660,en sp
GlTop,8/2k5/8/N6p/2PK1p2/P7/7P/3b4 w - - 0 41,d4e4 f4f3 e4e3 c7b6 a5b3 d1b3,1643,en ge
BQdbS,3r2k1/5ppp/p7/P1qp1p2/8/1QP2P2/1P2r1PP/3R1R1K w - - 3 27,d1d3 c5f2 f1f2 e2e1 f2f1 e1f1,1695,en gr mt op
0BYnD,2kr4/5p1p/p5pP/qpQ3P1/3R1P2/8/1P6/6K1 b - - 2 54,a5c7 d4d8 c8d8 c5f8 d8d7 f8f7 d7c6 f7c7,1657,al en fe
5vZ09,5k2/pp6/6pb/2pPp1Np/2PN2qP/6P1/PP1Q4/2K5 b - - 0 31,c5d4 g5e6 f8e7 d2h6,1631,ab en
0CWeX,4r3/1p3ppp/p7/2kn4/8/1N6/PP3PPP/3R2K1 b - - 1 21,c5b4 d1d4 b4b5 d4d5,1655,en ga
IRUsu,5r1k/ppp1b1pp/4P3/2P5/P7/8/2r2BPP/4RRK1 b - - 0 29,f8f2 f1f2 e7c5 e6e7 c2f2 e7e8q f2f8 g1h1,1640,en ve
CP1to,8/R5k1/7p/3B4/4P1KP/p7/1b3r2/8 b - - 6 46,g7g6 h4h5 g6f6 a7f7 f6e5 f7f2,1656,en sp
GOZo2,1k1r1b1r/pbpq2p1/1p1p1p1p/4nP2/2B1P3/2NQB3/PPPR2PP/3R2K1 w - - 5 16,d3d4 c7c5 d4d3 e5d3,1630,ge
0gS1Q,r3r1k1/ppQ2p1p/3P2p1/8/5P2/2N2R2/PPqb2PP/3R3K w - - 1 27,d6d7 c2d1 c3d1 e8e1 f3f1 e1f1,1627,ga gr mt op
KmqWG,1r2r3/5kpp/p4n2/2bp4/2pN4/5P2/PPP3PP/R1B1R1K1 w - - 2 21,c1e3 e8e3 e1e3 c5d4,1600,fe
AmUoO,1Q6/5pkp/3p2p1/8/1P1nP3/1q4P1/5PB1/6K1 w - - 3 41,b8d6 b3d1 g1h2 d4f3 g2f3 d1d6,1615,ab en
CGoB0,1R2Q3/p1p2p1k/6pp/8/7r/2P5/P1P2KPq/8 b - - 7 29,h4f4 f2e3 h2g3 e3d2 g3g2 d2c1 g2g1 c1b2,1662,en ve
IkUgX,rn1qk2r/ppp2ppp/3Bp1b1/8/8/6Q1/PP2BPPP/2R2KNR b kq - 0 12,d8d6 g3d6 c7d6 c1c8 e8e7 c8h8,1655,sp
I3YtC,r2q1rk1/pp4pp/3b2p1/2p1p3/3nN1P1/3P3P/PPPB1P2/R2QK2R b KQ - 7 17,d8h4 d2g5 d4f3 d1f3 f8f3 g5h4,1614,ge
28qRh,2kr4/p4R2/2p1p2p/2Q5/3n3p/8/PPPq4/1KR5 w - - 2 26,c5a7 d2c1 b1c1 d4e2 c1b1 d8d1,1640,al en gr mt op
Lke8Y,4r1k1/p2qrp1p/2b3pB/1p6/8/P1NP2QP/BPP3P1/5R1K w - - 0 22,g3f4 d7h3 f4h2 c6g2,1617,fe
6C99u,7r/pp4k1/8/8/4BR2/4PKPb/P2R1P2/6r1 w - - 7 40,g3g4 h3g2 f3e2 g2f1 e2d1 f1d3,1636,ab en mt
LdoHR,rnbq1rk1/1pR1ppbp/p2p2p1/3N4/3PP3/5N2/PP3PPP/3QKB1R b K - 3 11,e7e6 c7c8 d8c8 d5e7 g8h8 e7c8,1681,al ga op
B5uie,6k1/2p2n2/p5q1/1p1p1R2/3Pr3/2P2Q2/PP3B2/5K2 b - - 2 38,g6h6 f5f7 h6c1 f1g2,1644,en ve
40kHS,3r4/p7/3pkp2/2P1n1p1/4K3/P3B1P1/5P2/3R4 w - - 1 33,c5d6 f6f5 e4d4 d8d6 d4c3 d6d1,1619,en sp
E3eAp,rn1q1rk1/pp3pbp/2b1p1pB/3nN3/3P4/2N5/PP1QBPPP/R3R1K1 b - - 1 14,d8h4 h6g5 h4g5 d2g5,1694,ge
FUnIC,5r2/p4rk1/1p4p1/3Q4/3bp1B1/1P2P3/P1P3PP/5NK1 w - - 0 27,g4e2 f7f1 e2f1 d4e3 g1h1 f8f1,1645,al en gr mt
K5nbb,2r2rk1/pp1n1ppp/5nq1/2bpp3/8/1P1P1NNP/P1PB1PP1/R2Q1RK1 w - - 7 18,f3h4 g6g3 h4f5 g3g6,1619,fe
GQafZ,5bk1/5p2/p3n1qp/6P1/PpBPrp2/3Q3P/1P1B1P2/2R3K1 w - - 4 30,c4e6 e4e1 c1e1 g6d3,1671,ab fe
K4M7P,3r2k1/1p3pp1/p3bb1p/4q3/3p4/1P1B3P/P2Q1PP1/2BR2K1 b - - 3 27,f6g5 f2f4 g5f4 d2f4 e5f4 c1f4,1685,ga
07tZM,7k/p5bp/6p1/3b2B1/8/P2p4/1P3RPP/7K w - - 2 30,g5f6 g7f6 f2f6 d3d2 f6f1 d5b3,1630,en ve
JZoHN,6k1/R4p1p/2pP4/5p2/8/P2r1P1P/6r1/R3K3 w - - 0 40,a1d1 g2g1 e1f2 g1d1,1665,al en sp
Mpvqf,r1bq3r/p1p1b1p1/1pkp3p/4n2Q/4N3/3P3N/PPP3PP/R1B2RK1 w - - 2 16,b2b3 c8g4 h5e5 d6e5,1638,ge
KDyq0,r1b1k2r/1p1pnpp1/3Qp2p/P3P3/2q5/8/P4PPP/2RR2K1 b kq - 1 16,c4a2 c1c8 a8c8 d6d7 e8f8 d7d8 c8d8 d1d8,1634,gr mt op
1XPWF,r4rk1/ppqn1ppp/8/3B2Bn/3N4/2Pb1P1P/PP1N1RPb/R2Q2K1 w - - 1 16,g1h1 h5g3 h1h2 g3f1 h2g1 c7h2,1674,ab mt op
ISWU5,r5nr/p1Nk1ppp/bq2p3/2bp4/5B2/2N5/PPP2PPP/R2QK2R w KQ - 6 12,c7a8 c5f2 e1d2 b6d4 d2c1 d4f4,1605,ga
KEqrZ,4q2k/4b1pp/1Q2Nr2/p1p5/2Pp1pn1/P2P2P1/1P2PP1P/R4RK1 w - - 3 24,e6c7 e8h5 b6b8 f6f8,1638,ve
9EywR,2kr3r/2p2pR1/4b3/2p5/3pPP1p/3P4/2PK3P/R7 b - - 0 29,h8g8 g7g8 d8g8 a1a8 c8d7 a8g8,1687,en sp
5pnYt,3rnrk1/p4pbp/2pp2p1/q3p3/4P3/P1N1BP2/1PP2QPP/3R1RK1 w - - 1 16,e3a7 c6c5 a7c5 d6c5 d1d8 a5d8,1679,ge
1SQlJ,R7/1p5p/1k2p3/1b2q3/1Q6/P7/6PP/6K1 w - - 10 48,a3a4 e5e3 g1h1 e3c1 b4e1 c1e1,1687,en gr mt
61OuR,2rqk2r/pp2ppbp/3p2p1/4n3/3NP1nP/2N1B3/PPPQ4/2KR1B1R w k - 0 13,e3g1 g7h6 d2h6 g4h6,1618,fe
1cpvI,3r4/p1q2pk1/2pbp1p1/1p4Nr/3P2Q1/2P4P/PPB2P2/R5K1 b - - 1 24,d6f4 g5e6 f7e6 g4g6 g7f8 g6h5,1619,ab al ga
0ACFj,r3k2r/1p1b1ppp/p1nQ1n2/q1p5/4P3/2N5/PPPBBPPP/R3K2R w KQkq - 3 11,c3d5 a5d2 e1d2 f6e4 d2c1 e4d6 d5c7 e8e7,1620,al ga op ve
Mklev,rnb1k2r/pp3p1p/4pp2/qB6/3NP3/8/P4PPP/2RQ1K1R b kq - 3 13,c8d7 c1c8 e8e7 c8h8,1698,fe sp
Knr46,1k1r3r/ppp2p2/8/6B1/6p1/P7/1P2nPP1/3RRK2 b - - 3 23,d8d1 e1d1 e2c3 b2c3 h8h1 f1e2 h1d1 e2d1,1659,en ge
0yCkK,3q2k1/p4ppp/4b3/2Q5/1P6/6PP/r4PB1/4R1K1 b - - 0 24,d8d2 c5c8 e6c8 e1e8,1620,en gr mt op
8PduP,r1bqnr1k/ppp2pp1/2n4B/4P2Q/2pP4/2N5/PPP3PP/R4RK1 b - - 0 14,d8d4 h6e3 h8g8 e3d4,1614,ab
8IDcU,5r2/6k1/4pr2/1p1p3Q/pP1Pp3/P1P5/8/2R3K1 w - - 10 53,g1h2 f6h6 c1g1 g7h7,1649,en fe ve
BNzfz,8/6k1/2p5/2P1p1pP/4PpP1/8/2bN1K2/8 w - - 1 47,f2f3 c2d1 f3f2 d1g4 d2c4 g4h5,1697,al en sp
4X1ML,2r2r2/1p6/pn4kp/5pp1/1N1Pp3/1P2P2P/P1PK1RP1/R7 w - - 4 24,a1f1 a6a5 b4d3 e4d3,1694,en ge
9DPjE,2k4r/pp1n1pp1/2pbp3/8/2P1B2q/6N1/PP2QPP1/R4RK1 w - - 3 20,f1d1 h4h2 g1f1 h2h1 g3h1 h8h1,1624,gr mt op
LMW3R,2r1k2r/1p2bppp/pq2pn2/3p4/3P4/P1N3Q1/1PPB1PPP/1K1R3R b k - 2 18,e7a3 c3a4 b6d4 g3a3,1678,ab
Mg91e,4r2k/6b1/pp1p2Pp/2pP3n/P1P2Pq1/3Q1RB1/1P2N2P/7K w - - 2 33,h1g2 e8e2 d3e2 h5f4 f3f4 g4e2,1670,al ga
Bp6VM,8/2q1rp1k/p2R2pp/2p5/2P2Q2/6PP/P4P2/6K1 b - - 0 34,e7e6 d6e6 c7f4 g3f4 f7e6 g1g2 h7g7 g2f3,1672,en ve
2RcGZ,r2q4/2p1p1k1/p2pP1p1/5p2/1p1P1B1Q/1PnB4/bK1N1P2/8 b - - 1 30,d8f8 f4h6 g7g8 h6f8,1602,sp
9SjeI,6k1/p1p2p2/2p5/8/2PRb2p/1P2P3/P7/5KNr b - - 1 34,e4f5 f1g2 h1g1 g2g1,1679,en ge
1C2YF,5r2/6pk/7p/1Q2N3/3qn3/8/PP3PPP/4R1K1 w - - 3 27,e1e4 d4f2 g1h1 f2f1 b5f1 f8f1,1606,en gr mt
C70d7,3r1rk1/1pq2pp1/p6B/4b3/2P1NQ2/1P5P/P1P2P2/6RK b - - 2 21,e5f4 e4f6 g8h8 h6g7,1666,fe mt
Dg0z5,r1b1kb1r/1ppn2pp/p2q4/3Q4/5p2/2N5/PP1NBPPP/R3R1K1 b kq - 3 18,d6d5 e2h5 e8d8 e1e8,1690,ab mt
5hOMF,rn4kr/pp2b1pp/2p2n2/q5N1/3P4/2P5/PP2QPPP/R1B1K2R b KQ - 4 14,b8d7 e2e6 g8f8 e6f7,1609,ga mt
CAY7t,6k1/p5pp/8/1p6/1P1R4/1q2PP1K/2rp2PP/3Q4 b - - 3 46,b3e3 d4d8 g8f7 d1c2 e3e6 g2g4,1698,en ve
MR3kr,r1b2r2/pp4k1/7p/3qpP2/8/P5Q1/3B2PP/5R1K b - - 1 26,g7f7 g3g6 f7e7 d2b4 e7d8 b4f8,1671,sp
7AJOB,8/8/5k2/1pp2pp1/1r6/1P4P1/P2KR2P/8 b - - 1 35,c5c4 d2c3 b4b3 a2b3,1688,en ge
FzamB,5k2/pp3ppp/4b3/2Qp4/8/5P2/q5PP/4R2K b - - 1 21,f8g8 c5c8 e6c8 e1e8,1691,en gr mt op
Fls6S,rnbqk1nr/1pp3pp/p2p4/4p3/P1Q1Pp2/1P3Pb1/1BPP2P1/RN1K1BNR b kq - 0 9,b8c6 h1h7 h8h7 c4g8 e8e7 g8h7,1626,al fe ga
5l5Go,5br1/pp1k1p2/2n3q1/2PN1p2/1P1B1P2/P2Q2N1/7P/6K1 b - - 0 30,c6d4 d3d4 g6e6 d5f6 d7c7 f6g8,1659,ab ga
3bGW7,8/8/7p/8/3K4/7R/7r/7k w - - 2 64,h3h2 h1h2 d4e4 h2g3,1699,en ve
5NaDs,3rk2r/5p2/p1p1pqpp/2Bn4/PP2B3/3Q4/5PPP/4R1K1 b k - 4 25,f6c3 d3c3 d5c3 e4c6,1644,sp
AJmUD,2k4r/Q1p2p1p/1pq2p2/8/2P1r3/2P5/P4PPP/R4RK1 w - - 0 19,c4c5 e4a4 a7a4 c6a4,1690,en ge
EliFk,5rk1/3R1Rpp/p7/1p6/8/1Pq4P/6Q1/7K b - - 0 33,f8f7 d7d8 f7f8 g2d5 g8h8 d8f8,1680,al en gr mt
0s0dO,5rk1/5p2/1p6/p6p/3P4/7R/Pq3PPP/5QK1 w - - 0 32,f1d1 f8c8 g2g4 c8c1 d1c1 b2c1,1664,en fe
HO062,8/pppq1rk1/3p1p2/3QnRp1/4P1Pr/2N1B1K1/PPP3P1/R7 w - - 6 21,f5e5 d7g4 g3f2 f6e5 d5f7 g7f7,1671,ab
LJiS0,r4rk1/5ppp/1qn1p3/3p4/pP2n3/2PQPN2/RB3PPP/5RK1 b - - 2 17,a8a6 b4b5 e4c5 d3e2,1621,ga ve
2LmfD,2b1k2r/pr1p1ppp/4pn2/8/2R2B2/P7/1bP1PPPP/3K1BNR b k - 3 17,b2a3 c4c8 e8e7 c8h8 b7b1 d1d2,1610,sp
6uuYI,r2q1rk1/1bp2pp1/p2pp2p/4PP2/7N/6Q1/P1PB2PP/R6K b - - 0 19,d6e5 d2h6 d8f6 h6g5 f6g5 g3g5,1629,fe ge
Axkug,1knR4/pppB1p2/5p1p/4n3/8/P6r/1P3K2/4R3 b - - 7 32,e5d7 d8c8 b8c8 e1e8,1648,al en gr mt op
5yfVm,1r3r1k/pQ4pp/5q2/5p2/3nn3/P2B3N/1PPB1PPP/2KR3R w - - 3 22,b7d5 d4e2 d3e2 f6b2,1616,ab mt op
0ZyXi,8/5kpp/2p2b2/4B3/2P2P2/pK6/5P1P/8 b - - 3 41,f6e5 f4e5 a3a2 b3a2 f7e6 f2f4,1679,en ve
Hu6Li,r7/2R2ppp/3pk3/4p3/4P3/1n3P2/1P4PP/1K2B3 w - - 1 37,e1h4 a8a1 b1c2 a1c1 c2b3 c1c7,1667,en sp
EJ3Sv,3r4/R2P4/6pp/2k5/P1P1K3/7P/8/8 w - - 3 43,e4d3 c5b6 d3e4 b6a7 e4d5 d8d7,1688,en ge
26bUW,8/6pk/p3R2p/5r2/5q2/3r4/1PQ2PPP/6K1 w - - 0 38,c2d3 f4f2 g1h1 f2f1 d3f1 f5f1,1641,en gr mt
EhA5B,r5k1/p3qrpp/2pnpp2/1p1p4/1Q1P1P1P/P3PN2/1PP2PR1/2K3R1 b - - 1 22,d6c4 g2g7 f7g7 b4e7 g7g1 f3g1,1677,fe
0ZGmf,4r1k1/pp4p1/3q3p/3pp1r1/3P2P1/P1P1QPK1/1P2R1P1/7R w - - 4 30,h1h4 e5d4 e3f4 d6f4 g3f4 e8e2,1685,ab en
35YCc,2Q2nk1/5ppp/8/2B5/p3P3/2P1KPP1/7P/6q1 w - - 6 39,e3f4 g1c5 c8c5 f8e6 f4e3 e6c5,1677,al en ga op
5Z2Nm,5rk1/3R1p1p/5qpP/P4p2/8/1P2Q1P1/5PK1/8 w - - 2 40,b3b4 f6c6 g2h2 c6d7 e3c3 f7f6,1634,en ga ve
0lGeN,1k1r3r/1p6/p3p2q/5pN1/PPQ2P2/8/6P1/R3R1K1 w - - 1 26,a1d1 d8d1 e1d1 h6h1 g1f2 h1d1,1633,sp
5Ag94,r1b1q1rk/pp3p2/2p2P1p/4p2Q/2PP1b1N/3B4/PP3P1P/R4R1K w - - 1 20,d4e5 c8g4 h5g4 g8g4,1699,ge
L0flq,5r2/1pB3p1/4B1kp/pP1P4/P7/4b2n/6PP/1R4K1 w - - 4 35,g1h1 h3f2 h1g1 f2d1 g1h1 f8f1,1679,ab en gr mt
EVl7C,2b2rk1/1pQ1b1p1/1n1p3p/1B1Pp3/1P3q2/5NN1/5PPP/5RK1 b - - 0 20,b6d5 b5c4 c8e6 c4d5 e6d5 c7e7,1614,fe
0nyik,8/3bk3/3p1p2/1p5p/1P1KP1P1/4P3/6P1/3B4 b - - 0 43,d7g4 d1g4 h5g4 d4d5 e7d7 g2g3,1648,en ve
D9qCL,1r6/8/K1k5/2P5/R6P/P7/8/8 w - - 1 56,a6a5 c6c5 a5a6 b8a8 a6b7 a8a4,1624,en sp
KV438,2kr1b1r/ppp1pppp/2n2n2/q6b/2BP4/2N2P2/PPPBN1PP/R2Q1RK1 b - - 6 9,a5b6 c3a4 b6d4 e2d4,1613,ge
IF2EE,4r1k1/1p1Q2pp/pb6/3Nq3/8/3p4/P1P3PP/5R1K b - - 3 27,d3c2 d7f7 g8h8 f7f8 e8f8 f1f8,1666,en gr mt op
JxV6k,8/pp3pk1/4nbp1/3p4/PP1P2P1/5Q1P/4NP1q/2B2K2 b - - 0 34,f6d4 e2d4 e6d4 c1b2 g7f8 b2d4,1671,en fe
MoxKn,r3r1k1/pb3ppp/8/1B6/4n3/q4N1P/P1PN2P1/1R1KQ2R w - - 6 22,b1b3 e4c3 b3c3 e8e1 h1e1 a3c3,1629,ab
EZd3T,7k/p5q1/2p5/7p/4Qn1N/2P5/PP3r1N/7K b - - 0 37,g7f7 e4d4 h8g8 d4f2,1651,en ga
JuKgR,2kr1b1r/ppp2ppp/n7/3p4/2P3PN/P5P1/1P1KQPB1/R1B4q b - - 1 16,d5c4 d2c2 h1d1 e2d1 d8d1 c2d1,1667,ve
JuR8w,2k3r1/1pp2p2/3p3p/PNPPp3/1P2P3/5P2/4Q1Nq/1R3K2 w - - 0 32,c5d6 h2h1 f1f2 g8g2 f2e3 g2e2,1668,en sp
91uPm,2b5/1p4k1/2p2pN1/p1Pp1P2/P2P2P1/1P6/4K1B1/4n3 b - - 4 43,e1g2 e2f2 c8d7 f2g2,1663,en ge
6PP5T,5rk1/p5pp/2Q5/2p1p3/5n2/2NP4/PPP2qPP/6RK w - - 3 22,c3d1 f2g1 h1g1 f4e2 g1h1 f8f1,1669,al en gr mt op
DZkLR,r2qr1k1/1p1b2b1/p1n1p1Q1/3p2N1/3P2P1/2N1P3/PP3P2/R3K2R b KQ - 1 19,d8f6 h1h8 g8h8 g6h7,1645,al fe mt op
9mq8V,2rq1rk1/p3pp1p/1p1p2p1/3Nb2n/2P5/1P3Q1P/P4PP1/3RRBK1 b - - 1 19,h5f6 e1e5 d6e5 d5f6 e7f6 d1d8,1635,ab
JwnZp,2r2rk1/1p6/1q2p1p1/p2p4/PnB1P1P1/1PN3b1/1P1QK3/5R1R w - - 0 25,e4d5 f8f2 f1f2 b6f2 e2d1 f2f3 d2e2 f3h1,1663,ga
HS1QB,2kr3r/p1p1q1pp/1pQ5/8/1P2n3/6P1/P3PP1P/2RR2K1 b - - 5 24,d8d1 c1d1 c8b8 d1d7 e7e5 f2f4 e5c3 c6e4,1716,en
6uw5o,r3r3/pp3p1k/2p3pP/3p4/5qP1/2N1R2Q/PP6/2K4R w - - 0 25,h1e1 d5d4 h3f3 f4f3 e3f3 e8e1,1785,ga
MobCC,r5r1/3npp1k/1q1p4/2n2P1N/4PQ1p/Pp3P1P/1P6/1K4RR b - - 2 26,c5d3 h5f6 d7f6 f4h4 f6h5 h4h5,1724,mt op
J5mpS,5rk1/1p5R/p1b3p1/3p4/8/2qBQ3/P1P3PP/6K1 b - - 0 33,g8h7 d3g6 h7g6 e3c3,1743,ab en
9NkaD,6k1/1p3pp1/7p/2q5/2p2P2/2P4r/PP5N/3Q1RK1 w - - 1 28,f1f2 h3h2 d1d8 g8h7,1720,en fe
KNu0N,r2q1rk1/pp2bppp/1np1b3/8/1n1P4/2N2N2/PP1BBPPP/2RQR1K1 b - - 9 14,b4a2 c3a2 e6a2 b2b3,1705,ve
D3BXo,8/4k3/2K1ppp1/3pP2p/3P1P1P/8/8/8 b - - 1 44,g6g5 e5f6 e7f6 f4g5,1743,al en
1iYGp,2b2rk1/4R2p/p2p2pq/2pP2N1/2Pb1Pp1/8/P3Q1BP/7K b - - 5 34,g4g3 e7h7 h6h7 g5h7,1733,ge
HysTF,8/pN3p2/2p2p2/4p3/2P1PkP1/1P3P2/1P1r1K2/7R w - - 1 29,f2g1 f4g3 g1f1 d2d1 f1e2 d1h1,1768,en sp
LkyVr,3r2k1/pp3ppp/4p3/1bq1n2P/6Q1/2B5/PPP3P1/2K2B1R w - - 5 22,c3e5 c5e3 c1b1 e3e1 g4d1 d8d1,1750,ga gr mt
BqHCj,1k1r3r/n1p5/7p/Q1Pp4/1p3R1P/1Pq1P1P1/P2RK3/8 b - - 3 32,h8e8 f4b4 b8a8 b4b8 a8b8 a5c3,1704,ab
5kiJp,r2q1rk1/pp4p1/1bn1p1p1/3p1p2/3N4/2P1PBP1/PP3PP1/R2QK2R b KQ - 3 16,d8f6 d4e6 f6e6 f3d5,1735,fe
M0fNi,8/P4pk1/6p1/2R5/1K6/1P4rp/8/8 b - - 0 38,g3g4 c5c4 h3h2 a7a8q,1777,en ve
KKD0t,8/4R2P/7r/5p2/6P1/5k2/2K1p3/8 w - - 1 59,g4f5 h6h7 e7h7 e2e1q,1748,al en
Bm1Cz,1k4r1/1pp5/p1p5/8/5qnQ/2NP4/PPP3K1/6BR w - - 0 35,h1h3 g4e3 g2h1 g8g1 h1g1 f4f1 g1h2 f1g2,1751,ab al mt op
BSwlx,2r2rk1/pp1n1pp1/qn5p/5R2/1bNP3B/PP1Q3P/4N1P1/2R3K1 b - - 0 21,b4d6 f5a5 c8c4 a5a6,1794,ge
DDwZH,R7/P4k2/8/5p2/6p1/6P1/r7/5K2 b - - 4 61,a2a3 a8h8 a3a7 h8h7 f7f6 h7a7,1746,en sp
40V7B,4rr1k/1p4pp/pqnRQ3/8/8/1P3N2/P4PPP/R1B3K1 w - - 1 19,e6d5 e8e1 f3e1 b6f2 g1h1 f2e1,1701,ga gr mt op
0cl2u,3r2k1/p1QP4/2p4p/5pq1/1P2p3/2P5/P2R4/2K5 b - - 2 42,e4e3 d2g2 g5g2 c7d8 g8g7 d8e7,1782,al en fe
IFw8T,5k2/4p3/4P1pp/1P6/2P5/4K2P/1P3Pr1/8 b - - 0 31,g2h2 b5b6 h2h3 f2f3,1763,en ve
54Fft,1r4k1/p1r2pp1/4p2p/1P1nP3/3RQP2/2p5/q1P3PP/B2R2K1 b - - 0 30,b8b5 d4a4 b5b1 a4a2 b1d1 g1f2,1707,ge
BfrOC,6k1/5p2/1R2p3/3p2p1/P2P3p/4PqP1/5P1P/R5K1 w - - 0 28,g3g4 h4h3 g1f1 f3h1 f1e2 h1a1,1727,en sp
0gF7p,1B1R3k/1b3rpp/4Qbn1/8/2P5/1P6/2r3PP/5R1K b - - 1 27,f6d8 e6e8 g6f8 e8f8 f7f8 f1f8,1754,ga gr mt
7v8G8,8/8/4pp2/3n1kp1/1p2R2p/1P1r1P1P/1R4P1/5K2 w - - 1 43,b2b1 d5c3 b1e1 c3e4 e1e4 d3b3,1755,ab en ga
D3EI0,8/5pk1/4n2p/3P4/2p1Q3/B7/5K2/3q4 b - - 0 47,d1d4 e4d4 e6d4 a3b2 g7f6 b2d4,1709,en fe
K6R8I,8/1p6/8/PpP2k1p/4p3/4K1P1/8/8 b - - 1 48,f5e5 c5c6 e5d6 c6b7 d6c7 a5a6 b5b4 e3e4 b4b3 e4d3,1736,en ve
7QakX,3rr3/p1p2pk1/6b1/4p3/2BbNp1q/3P1P2/PPPQ2PP/4RR1K w - - 4 26,c2c3 h4h2 h1h2 e8h8,1786,al mt op
3zPQW,1k1rr3/5Rp1/Bpb3qp/3pP3/5P2/P7/1PP1Q1PP/R5K1 w - - 1 22,a6b5 c6b5 f7g7 g6g7,1708,ge
GTShy,2k3rr/ppp4q/2n1p3/3p4/3P1B1n/2P2N2/PP2QRPP/R5K1 w - - 5 21,f4g3 g8g3 h2g3 h4f3 f2f3 h7h1 g1f2 h1a1 e2e6 c8b8,1750,op sp
7rWMH,1k1rr3/pPq5/8/3p1p2/1Q2n2p/1NP3p1/1P3PPP/R4RK1 w - - 0 27,a1a7 g3h2 g1h1 e4f2 f1f2 e8e1 f2f1 e1f1,1778,al gr mt op
MnCTl,r4kr1/pp2qp2/2nNp3/3pP2p/3P2p1/P4N1b/1P1QBP1K/2R1R3 w - - 0 21,f3g1 e7h4 d2e3 h3f1,1759,ab
9J5Zn,4rrk1/pp4pp/2p5/5P2/6pq/1P4b1/PBQ4P/R5RK b - - 1 27,g3f2 c2c4 f8f7 g1g4,1760,fe
1ARWc,8/2k4p/pR4p1/2P2p2/1P2p3/K7/2b4P/8 w - - 3 52,b6a6 e4e3 a3b2 e3e2 a6a1 c2d1,1725,en ve
FLkVF,2r3k1/1b1qp2p/p2p2pQ/1p2n1Pn/4P3/P1N2P2/1PP1B3/2KR3R w - - 1 22,f3f4 e5f7 h1h5 f7h6,1746,ge
GLNoq,8/6k1/4p2p/Q3Pp1P/p1pPqPp1/6P1/PPK5/8 w - - 1 34,c2c3 e4e1 c3c4 e1a5,1775,en sp
GoRRR,r3r1k1/5N2/p4q1Q/1p6/8/1PPb4/1P2nPPP/R4K2 w - - 0 25,h6f6 e2c1 f1g1 e8e1,1715,ab gr mt
LQluc,5rk1/1br2pbp/3Np1p1/1p1nP3/1p1q4/1P1B3P/2P1Q1P1/1R1N1R1K b - - 1 25,g7e5 d6b5 d5f4 b5d4 f4e2 d4e2,1737,ga
3Fvhu,3rk2r/ppp2ppp/1bn5/3QPqN1/4p3/2P5/PP3PPP/R1B2RK1 w k - 4 15,d5e4 f5f2 f1f2 d8d1 e4e1 d1e1,1792,fe mt op
81Jpz,8/R7/1pk5/2r4P/3K4/p7/8/8 b - - 1 45,c5a5 a7a5 b6a5 d4c3,1711,en ve
GM2fz,4r2k/p3P2p/8/3P4/5P2/6PB/4PnK1/8 b - - 4 40,f2h3 d5d6 h3f4 g3f4 h8g7 d6d7 g7f7 d7d8q,1724,en ge
KqOMh,r3k2r/2pb1pp1/p3p2p/1p1pN1P1/1q1Pn3/2NQP3/PPP2PP1/R3K2R w KQkq - 1 16,g5h6 b4b2 c3e4 b2a1 e1d2 a1h1,1704,sp
0NL4m,r4rk1/1R3ppp/p1p5/3nP3/8/P4Q1B/2q2PPP/5RK1 b - - 0 20,a8b8 f3f7 f8f7 b7b8 f7f8 h3e6 g8h8 b8f8,1776,al gr mt op
462zl,r2qr1k1/pp3ppp/2p5/3nb3/8/1P2PB1P/PB3PP1/2RQ1RK1 w - - 1 16,d1c2 d5b4 c2b1 e5b2 b1b2 b4d3 b2b1 d3c1,1783,ga
96abx,r6k/p1R2B1p/1p1r2pB/4p3/3bb3/8/P4PPP/5RK1 b - - 2 22,e4d5 h6g7 h8g7 f7d5 g7h8 d5a8,1711,ab
5Qs8K,3r1rk1/1p3pp1/p7/3bp1pP/6P1/8/PPP1BP2/1K1RR3 b - - 1 23,f7f6 d1d5 d8d5 e2c4 f8d8 e1d1,1736,en fe op
99jvE,8/8/p4pk1/P2p4/3P2P1/5K2/8/8 b - - 0 46,f6f5 f3f4 f5g4 f4g4 g6f6 g4f4,1734,en ve
FxV3R,r1bk3r/1pp2Qbp/p3p1p1/3qN1Pn/3Pp3/2P1B3/PP3P1P/2KR2NR w - - 1 15,g1h3 h8f8 f7f8 g7f8 c3c4 d5a5,1723,ge
AA9fl,r7/2qn1k1p/p4npQ/1p1Pp3/8/1P3P2/1PP3P1/2KR3R b - - 0 22,d7c5 h6h7 f6h7 h1h7 f7e8 h7c7,1711,op sp
JPW0O,R7/6kp/3r2p1/p7/4pr2/2P1nB2/PP4PP/4R2K w - - 0 29,e1e3 d6d1 f3d1 f4f1,1709,en gr mt op
6tWnF,4r1k1/pp3p1p/2p3p1/5q2/1PP1n3/5N1P/P3QPP1/4R1K1 b - - 4 24,e8e6 f3d4 e4c3 e2e6 f7e6 d4f5,1762,en ga
0Kx6o,r3nrk1/2qb1pp1/4p2p/3p3Q/3B4/P1PB4/2P2PPP/R4RK1 w - - 0 18,h5g4 e6e5 d4e5 d7g4 e5c7 e8c7,1788,ab
GBRL4,2r5/1pkp2p1/2rQ4/p3PpNp/3P1Pq1/6P1/PP5P/2R3K1 b - - 7 29,c7d8 g5e6 d8e8 d6f8,1773,en fe mt
3eGPU,2kr4/1p3p1R/p3p1p1/4P3/Pb1qBP2/5QP1/1P1r2P1/R4K2 w - - 1 24,a1c1 b4c5 c1c5 d4c5,1745,ve
9flih,8/p5pp/1p1k4/1P2pPP1/P3K3/8/8/8 b - - 0 30,h7h6 f5f6 g7f6 g5h6 d6e6 h6h7,1767,al en
B5Lxj,r4rk1/4npp1/4p1bp/pN1p4/1q1N2PP/1P3P2/P5K1/2RQ1R2 b - - 0 23,a8c8 a2a3 b4c5 c1c5,1781,ge
61AWi,1Q1k4/2p2p1p/2P2p2/2b2q2/8/6P1/PPPr1P1P/5RK1 b - - 7 26,d8e7 f1e1 e7d6 b8d8 d6c6 d8d2,1799,en sp
JrYBI,3r3k/pp5p/5Np1/q3Q3/8/8/PPP2PPP/3KR3 w - - 1 23,d1c1 a5d2 c1b1 d2d1 e1d1 d8d1,1716,en gr mt op
17mUi,8/1k3p1Q/p3b1p1/1p1pP1q1/8/PP2P3/1B3PPP/6K1 w - - 0 25,h7h8 g5f5 h2h4 f5b1 g1h2 b1b2,1772,en ga
15fQb,5r2/2p2pk1/1pBp4/1Pn1rP1p/p2RPKpP/P1P3P1/4R3/8 w - - 1 37,e2e3 c5e6 f5e6 f7e6,1705,ab en mt op
LVyFf,5k2/1b3p1p/p2R1bp1/1p3q2/8/P6r/B1PQ1PP1/5RK1 w - - 0 22,d2b4 h3h1 g1h1 f5h3 h1g1 h3g2,1742,al fe mt op
KJExn,8/8/1p1k1p1p/1P2p3/3K1PP1/6P1/8/8 w - - 0 48,f4e5 f6e5 d4c4 d6e6,1750,en ve
IWsdr,4rrk1/ppp2ppp/1b1p2q1/4n3/3NPR2/1BPNP2b/PP2Q1P1/5RK1 b - - 1 19,h3g4 d3e5 g4e2 e5g6 e2f1 g6f8,1724,fe ge
2tah9,4k2r/3q1pp1/4p3/1p1pP1P1/4nB2/2PQ4/rP3P2/1R3RK1 w k - 7 24,b1a1 a2a1 f1a1 h8h1 g1g2 h1a1,1791,sp
5i5VG,r1b2rk1/ppp3pp/6q1/3NQ3/8/1P3n2/PBP4P/1K1R1R2 b - - 0 20,f3e5 d5e7 g8h8 f1f8,1761,al ga gr mt
9OJn2,r1bqr1k1/pp4Pp/3pppn1/8/3P2PB/4PQ2/PPP2P2/R3K2R b KQ - 0 17,g8g7 h4f6 d8f6 h1h7 g7h7 f3f6 e8f8 f6g5,1703,ab al ga
H5VzO,8/2PK4/5k2/3B3p/8/2r5/8/8 b - - 0 47,h5h4 d5c6 c3d3 d7e8,1747,en ve
8pcXR,8/5pRp/5k1P/8/3b4/5p2/8/5K2 w - - 5 56,g7h7 f6g6 h7g7 d4g7 h6g7 g6g7,1739,en ge
5VD89,2r2rk1/1p3pp1/1np1pnp1/p5B1/PbpqP3/2N3P1/1PQ2PBP/3R1RK1 b - - 1 17,d4c5 g5e3 c5e5 e3b6,1729,sp
1sGpF,r2r2k1/ppp1qpp1/1n2p1n1/6PQ/2PP4/2PBB3/P2K1P2/7R b - - 5 20,c7c5 h5h7 g8f8 h7h8 g6h8 h1h8,1716,gr mt op
0yCFT,4r1k1/p1p2p2/2p4p/2p3pq/4P3/1P2QP1b/PBP4K/R5R1 w - - 0 24,e3c3 h3f1 h2g3 h5h4,1795,ab mt
FJMUL,2k1r2r/pppn1ppp/3b4/2PP3n/3P1p1q/1B3P2/PP2N2P/R1BQ1R1K w - - 1 15,c5d6 e8e2 d1e2 h5g3 h1g2 g3e2,1770,al fe op
GGIZK,r5k1/5pbp/3p2pB/1Q6/P6q/8/2r2PPP/1R2R1K1 w - - 2 25,b5b8 c2c8 b8c8 a8c8,1778,ve
5H7iT,1r3rk1/5pbp/6p1/R2qp3/1pN5/6P1/1PP1Q1PK/5R2 b - - 1 26,d5d4 f1d1 d4d1 e2d1,1771,ge
KYFEw,r1r3k1/6p1/4p3/p1n2pR1/6P1/b3KP2/P1p4Q/B2R4 w - - 0 33,d1h1 c2c1q h1c1 a3c1 e3e2 c1g5,1702,sp
9MFcP,4r1k1/1p3Qpp/p1bq4/8/8/4bRP1/PPP3KP/5R2 b - - 0 28,g8h8 f7e8 c6e8 f3f8 d6f8 f1f8,1762,ga gr mt op
ASgFr,2r1r1k1/BQb1qpp1/2p1n1p1/4p3/1P2P1P1/2P4P/P4PB1/3RR1K1 w - - 1 22,b7c6 c7b8 d1d7 c8c6 d7e7 e8e7,1715,ab
EwKe9,2r1k2r/pp3pp1/2p1pn2/8/2PP2b1/1P2QNq1/PB4B1/R3R1K1 w k - 0 18,e3f2 h8h1 g1h1 g3f2,1755,al fe
JeQtA,7k/p1N2p1p/2p2P2/3pP3/1P1P2r1/P7/5K1P/8 b - - 0 39,g4d4 e5e6 d4f4 f2g3 f4f6 e6e7,1757,en ve
LqAsk,r1bqk2r/ppp2ppp/2np4/8/Q2PP1n1/6P1/PP3PBP/RN2K1NR w KQkq - 2 11,d4d5 d8f6 g1f3 f6b2 e1g1 b2a1,1730,ge
IJsVw,1n1k3r/Q4pp1/3qp1b1/1R6/8/3P3P/P4P2/6K1 b - - 2 28,d8c8 a7b7 c8d8 b7b8 d6b8 b5b8 d8d7 b8h8,1796,al en sp
8hg6i,3r2k1/2R1Qppp/p7/8/8/3b1B1P/1q3PP1/6K1 b - - 1 27,d8f8 e7f7 f8f7 c7c8 f7f8 f3d5 g8h8 c8f8,1736,al en gr mt op
3cpOV,7k/1p6/3p3p/1P1Pp1q1/3nPp2/5P1P/4B3/4QK2 w - - 4 37,e1c3 g5g1 f1g1 d4e2 g1f1 e2c3,1700,al en ga op
8dYpY,2r1k3/p5pp/3Q4/2n2p2/2B5/q3PP2/1R3KPP/8 w - - 4 27,b2a2 c5e4 f3e4 a3d6,1717,ab en
GeqQH,8/3R2kp/8/4q1p1/5p2/3R3P/5P2/5K2 b - - 1 53,g7g6 d3d6 g6f5 d6d5 e5d5 d7d5,1702,en fe
I0vlb,r4rk1/1p3ppp/p1N1pn2/3p4/3q1B2/1P1Q4/P1P2PPP/R3R1K1 b - - 0 15,d4d3 c6e7 g8h8 c2d3 f8e8 f4d6,1732,ve
6CxPo,2r2bk1/q1r1nppp/1R2p3/1Q1pP3/3P4/1N3N1P/6PK/1R6 b - - 12 29,e7f5 b1a1 a7b6 b5b6,1724,ge
36GpW,6Q1/3k4/1p6/3P4/2P1q3/8/6K1/8 w - - 9 55,g2h3 e4h1 h3g3 h1g1 g3f4 g1g8,1729,en sp
8qVTl,r6k/pb2R1p1/2p4p/5r2/3P3q/1Q6/PP4PP/4R1K1 w - - 0 25,b3b7 h4f2 g1h1 f2f1 e1f1 f5f1,1744,en gr mt op
FsPQ2,r2qr1k1/pb3pNp/2p5/2bp4/2P1nB2/2N2Q2/PP3PPP/R3R1K1 b - - 0 17,c5f2 f3f2 e4f2 e1e8 d8e8 g7e8,1705,ga
244hz,2nq3r/2p1bpkp/1p2pNp1/4PnP1/2PP3N/1P2B3/5Q1P/5RK1 b - - 3 25,f5e3 f6h5 g6h5 f2f7,1700,ab mt op
G79bq,r2qkb1r/pp3ppp/4pn2/1Bp1n3/6b1/3P1N2/PPP3PP/RNBQ1RK1 b kq - 1 9,f6d7 f3e5 g4d1 b5d7 d8d7 e5d7,1756,fe op
EN4Qv,2r3k1/p7/6p1/8/3B4/r1p1KP1P/P1R3P1/8 b - - 3 36,a3a2 c2a2 c3c2 d4b2,1729,en ve
2bngx,r5k1/1R2brpp/p1p5/2pp4/8/3P4/q1PQNPPP/5RK1 b - - 0 19,a6a5 e2c3 a2a3 b7b3 a3b4 b3b4,1778,ge
FpRW7,3r4/p2q2kp/1p1p1bp1/3QB3/5p2/P6P/1P3PP1/3R2K1 w - - 1 34,d5d6 d7d6 d1d6 d8d6 e5d6 f6b2,1732,en sp
LSdtV,8/4Q1R1/q1p4p/p1p1p1bP/4P1k1/2P5/PP6/1K6 w - - 2 36,e7e5 a6d3 b1a1 d3d1,1754,en gr mt
L39LG,2r2k2/3r1n1p/6p1/8/1p4PP/2b1QP2/P3R1K1/8 b - - 8 39,c3f6 e3e6 c8d8 e6f6,1790,en ga
9zMzE,r2q2rk/1p3pp1/p1bQpn1p/2p4P/4P2R/PBNP4/1PP2P2/2KR4 w - - 1 24,d6c5 f6d7 c5e3 d8h4,1703,ab
2NFq7,k7/PpQ2pp1/3pq3/1B6/2P1Pp2/1K1P4/1P6/7r b - - 0 36,a8a7 b5c6 e6c8 c7c8,1743,en fe
AArzR,r5k1/4b1p1/4Rp2/r2p2p1/3P4/p3P1P1/5PP1/R2B2K1 b - - 0 28,a8b8 e6e7 a3a2 d1c2,1740,en ve
KawPF,4rk2/p4p1Q/1pq1p1p1/2r5/5P2/2P5/P1P3PP/R4RK1 w - - 0 21,f1f3 c5h5 h7h5 g6h5,1708,en ge
D2QOw,8/8/8/8/8/4K3/R7/4k1r1 b - - 37 80,e1f1 e3f3 f1e1 a2a1 e1d2 a1g1,1723,en sp
9kWl8,2kr3r/ppR2ppp/3Q1n2/1q6/8/8/P1P2PPP/3R2K1 b - - 4 22,c8b8 c7d7 b8a8 d7d8 h8d8 d6d8,1782,ab gr mt
LscCV,r2qnr1k/pb3p1p/1p3b1P/4pN2/3pP1Q1/3B2R1/PP4P1/R1B1K3 b Q - 1 19,e8d6 g4g7 f6g7 h6g7 h8g8 f5h6,1746,ga mt op
6hEmL,r1b1r1k1/p1pp1ppp/1pnn1q2/3N4/8/1B4R1/PPPQ1PPP/5RK1 b - - 3 19,f6d8 d2h6 d6f5 d5f6 d8f6 h6f6,1787,fe
KFIFv,8/4Q1pp/3p4/4p2k/1P2P3/5qP1/7P/6K1 b - - 0 58,f3e4 e7h4 e4h4 g3h4 h5g6 b4b5,1712,en ve
DyrML,r1b1k2r/1ppn1pp1/p1q1p2p/1BPp4/P2Pn3/2N1PN1P/1P3PP1/R2QK2R b KQkq - 2 11,a6b5 a4b5 a8a1 d1a1 c6c5 d4c5,1750,ge
InOTF,4rr1k/pp4pp/6p1/4P3/3Q3b/2B2qNP/PP3PR1/1R2K3 w - - 1 25,g3e2 f3g2 d4h4 g2h1 e1d2 h1b1,1753,sp
33PcX,3r4/2Q4p/pNP3pk/1pb5/4P3/P4P2/Bq3RPP/2R3K1 w - - 3 34,c1c5 d8d1 f2f1 b2d4 g1h1 d1f1,1714,al ga gr mt
DNM68,2krr3/ppp2pp1/3pqn1p/2b5/4P3/2NQB3/PPP2PPP/R3R1K1 b - - 7 14,f6e4 e3c5 e4c5 e1e6 c5d3 e6e8 d8e8 c2d3,1703,ab
DENMH,5rk1/5bp1/1prq3p/3N2bP/1RPp1NP1/3P1Q2/8/5R1K w - - 0 30,f4g6 f7d5 f3d5 d6d5 c4d5 f8f1,1799,fe
9Ntwe,r4rk1/p1qnbppp/5n2/1pp1p3/2N5/2PBPQ1P/PP3PPB/2R2RK1 w - - 0 15,c4e5 d7e5 f3f5 e7d6,1784,ga ve
Mnwzq,rn1q1rk1/p1pp1pp1/1p2pB1p/8/2BPb3/2P2N2/P1P2PPP/R2QR1K1 b - - 0 10,e4f3 d1f3 d8f6 f3a8 b8c6 a8b7,1760,ge
Euh9U,4r1k1/2r3p1/pp4Np/5p1P/1PPRnP2/PK6/8/4R3 b - - 0 36,e4c5 b4c5 e8e1 d4d8 g8f7 d8f8 f7e6 f8e8 e6d7 e8e1,1798,en op sp
14AUi,6k1/2qN2pp/p3p3/3R1r2/1p4Q1/5p1P/Pbn2PP1/5BK1 b - - 0 32,f5d5 g4e6 g8h8 e6e8,1706,ga gr mt
7tO0r,1k5r/p3P2q/2Q3pb/4p3/PP2P3/2N2PP1/7P/5RK1 w - - 1 28,c3d5 h6e3 f1f2 h7h2 g1f1 h2f2,1753,ab en fe mt
KFbqt,8/8/8/4kBp1/6K1/6bp/8/8 w - - 0 63,g4g3 e5f5 g3h3 f5f4 h3g2 f4g4,1714,en ve
6wMlb,2r5/5pk1/4bp1p/p2p4/8/qP1Q1P2/P5PP/1B2R2K b - - 1 26,c8c1 d3h7 g7f8 h7h6,1760,al en
IoEQa,r5k1/3q2b1/2Np4/2pPpR1p/r1Q5/3PP2P/6PK/5R2 w - - 1 31,c4b5 a4b4 b5b4 c5b4,1760,ge
721JN,5Q2/7p/4N3/p4K2/k7/8/nq6/8 b - - 12 54,h7h5 e6c5 a4b5 f8b8 b5c5 b8b2,1704,en sp
MggC9,2r2rk1/3Nb1p1/p3RpQ1/q2p1n2/P3nPR1/8/3B2PP/7K w - - 1 32,e6e7 c8c1 d2c1 a5e1,1708,gr mt op
FQElG,8/R4N1k/P3b1pp/2n5/rp2B3/6PP/5P2/6K1 b - - 0 39,a4a6 f7g5 h7g8 a7a6 c5a6 g5e6,1722,ab en
CUerU,r5rk/1bq4n/p4p1P/4pQ2/3PP3/2PB4/3B1P2/R3K2R w KQ - 1 27,e1e2 b7c8 f5f3 c8g4 f3g4 g8g4,1784,fe
ELrM5,r6k/ppqR2p1/4B2p/8/1n6/8/P5PP/Q5K1 b - - 2 23,c7b6 g1h1 a8g8 e6g8,1733,en ve
F5Vpp,8/8/2k1rp2/2b2Rp1/PpN1P3/1P1p1KP1/7r/3R4 w - - 2 38,d1d3 h2f2 f3g4 e6e4 g4h5 f2f5,1778,al en
3tAXR,r3r1k1/pp1qbpp1/2p2n1p/3pB3/8/2PB1Q1P/PP3PP1/R3R1K1 b - - 3 16,a8d8 d3f5 d7f5 f3f5,1734,ge
IKUGF,6rr/pRqk4/5p2/8/3PQ3/P3Pp2/5B1b/5R1K b - - 1 31,h2g1 f2h4 h8h4 e4h4 c7b7 h4h7 d7d6 h7b7,1730,fe ga op sp ve
6Sg8T,1R4Q1/4p2p/p2p2pk/4p1b1/4P3/2P2r2/P4qPP/R6K w - - 2 31,a1g1 f2g1 h1g1 g5e3 g1h1 f3f1,1708,al en gr mt op
KNNTf,2rr2k1/pp2b2p/4pp2/1q4p1/3P1BN1/2P2PQP/PP4P1/2R3K1 b - - 1 26,g5f4 g4h6 g8h8 h6f7,1730,ab mt
9xn7F,rn5Q/4nkpp/p7/1p6/2q1b3/P1N5/1PP2PPP/R1B1K2R w KQ - 0 15,c3e4 c4e4 c1e3 b8d7 h8a8 e4a8,1725,ge
9RjON,2r2nk1/5ppp/1p2p3/pPq1P3/P3BP2/3Q2P1/7P/3R2K1 w - - 0 28,d3d4 c8d8 d4c5 d8d1 g1f2 b6c5,1794,en fe op sp
Fiy85,5rk1/R4Rpp/8/3pP3/3Pb3/4r1PB/7P/6K1 b - - 0 26,f8f7 a7a8 f7f8 h3e6 g8h8 a8f8,1795,al en gr mt
Fbout,r7/7p/P2k2p1/1B1p1p2/1KnNp3/4P1PP/5P2/8 b - - 0 46,a8a7 b5c4 d5c4 d4b5 d6c6 b5a7,1739,en ga
5rjck,3r3k/Q1R4p/5np1/4q3/1P6/6PP/P4P1K/8 b - - 0 28,d8d2 a7b8 f6g8 c7h7 h8h7 b8e5,1781,ab al en
MNjqM,2r2r1k/1p3pbp/p2Q2p1/4B3/4P3/5R2/1Pq3PP/5RK1 b - - 1 21,c2c5 d6c5 c8c5 e5d6 g7d4 g1h1,1706,ga ve
KKrVY,r5k1/ppp2p1p/2n1r2p/2q1P3/8/P1PQ1N1P/5PP1/R3R1K1 w - - 0 19,d3d7 a8d8 d7c7 e6e7 c7d8 c6d8,1772,ge
F8Ph7,7r/p2k4/5p1p/3p1pp1/1b1P4/PP2P3/2r1KPPP/RN5R w - - 1 20,e2d1 h8c8 a3b4 c2c1 d1d2 c1h1,1729,en op sp
CQ9Ws,5rk1/1Q3ppp/1P2p2r/8/3q4/6b1/R6P/5R1K b - - 0 25,f8b8 b7f7 g8h8 f7f8 b8f8 f1f8,1711,gr mt op
9oj9p,r1b2rk1/pp2q2p/1nnppppb/6N1/3P3P/1B2BQ2/PPPN1PP1/R3K2R w KQ - 0 13,g5e6 c8e6 e3h6 e6b3,1710,ab
3RpYu,r3k2r/p1p2ppp/2pb4/4q3/2P1pP2/8/PP1PQ1PP/R1B2RK1 b kq f3 0 13,e4f3 e2e5 d6e5 f1e1 e8c8 e1e5,1716,fe
DBBvU,8/8/8/6R1/1kn5/p7/6PP/6K1 w - - 0 44,g5g8 a3a2 g8b8 b4a4 b8a8 c4a5,1794,en ve
CWlqt,8/R6p/6p1/3pk3/8/5KPr/8/8 b - - 1 43,h7h5 f3g2 h3g3 g2g3,1785,en ge
4zGg6,r3k2r/pp3ppp/4p3/1Q1p4/8/7P/q1P3P1/5R1K b kq - 1 20,e8f8 b5b7 f7f5 b7a8 f8f7 a8h8,1707,en sp
BrEtI,5rk1/pR4p1/2qNP3/4B3/3PnNp1/8/PP6/1K5R w - - 5 31,f4g6 e4d2 b1a1 c6h1,1725,ab gr mt
8c1BZ,r4rk1/1pqnb1pp/p1p1pp2/P2pP3/NP1P2Q1/3PP1P1/7P/1RB2RK1 b - - 1 19,f6e5 g4e6 g8h8 e6e7 f8f1 g1f1,1767,ga
KAlGC,3r1k2/ppp1pp1p/8/8/3n2Q1/4q1P1/PPPN3P/R1KR4 w - - 9 25,c2c3 d4e2 c1c2 e3d3 c2b3 e2d4 g4d4 d8d4,1746,fe
CvtGc,8/5ppk/5R1p/3p4/8/P1pp4/5PPP/5K2 b - - 0 37,g7f6 f1e1 h7g6 a3a4 g6f5 a4a5,1759,en ve
FAYHm,r4Bk1/p5pp/1pQ5/8/3pPn1q/1P5b/P1P2PPP/RN3RK1 w - - 1 18,f8e7 f4e2 g1h1 h3g2 h1g2 h4g4 g2h1 g4f3,1764,al mt op
9Dfkv,8/8/2b1k3/2p1b2N/1p4pN/1P1Pp3/2P3P1/5K2 w - - 0 35,f1e2 c6e8 h5g7 e5g7,1794,en ge
5cpBN,r1br2k1/pp2bppp/2p2n2/8/NPP1qB2/P7/1Q2B1PP/R4RK1 b - - 4 19,c8g4 e2g4 f6g4 a1e1 e4c4 e1e7,1775,sp
H4rOq,1r5k/1P4pp/4p3/2qbQ3/2p1p3/4P1P1/4B1PP/1R4K1 b - - 2 31,b8b7 e5b8 b7b8 b1b8 c5c8 b8c8,1700,en gr mt op
4HRK9,r3r1k1/3p1ppp/p1b5/1p6/3BPn2/1B1P4/PP3PPP/2R2RK1 w - - 1 22,f1d1 f4e2 g1f1 e2d4,1764,ga
IqPfc,r1bq1r2/1pp2kpN/p1n5/b2p3P/3Pp3/2P1BP2/P5P1/2RQ1RK1 b - - 0 20,f8h8 f3e4 f7g8 f1f8 g8h7 f8d8,1723,ab ga
IkQ4A,3r1rk1/p4p1p/4pQ2/3p4/3P4/2q3P1/P4PP1/2R1R1K1 b - - 1 26,c3d3 e1e5 d3g6 e5g5,1759,en fe
B45Ju,3r2k1/r4p2/1QB1pqp1/p1R4p/P2P3P/6P1/5P1K/8 b - - 14 42,f6d4 b6a7 d4f2 c6g2,1700,en ve
28P78,3b4/3k4/1P5n/2P4P/5r2/2K5/5p2/3R1B2 b - - 3 44,d7c8 f1a6 c8b8 d1d8,1779,al en mt
GqCsf,r3r1k1/p3b1pp/5p2/3R3Q/q1p5/4B3/PPP2PPP/2K1R3 b - - 0 22,a4a2 d5a5 a2a5 h5a5,1726,ge
50tzU,5rk1/p4pp1/Q3p3/8/P2PRn2/6BP/1Prq1P2/4RK2 b - - 6 31,f4h3 e4e2 d2d4 e2c2,1756,sp
Lga7N,6rk/pp3Qpp/2p5/4PB2/3q2b1/8/PP4PP/5R1K b - - 4 24,g4e2 f7g8 h8g8 f5e6 g8h8 f1f8,1717,al en gr mt op
6y4R6,r2q1rk1/pp3ppp/2pp1b1B/5P2/4P3/1PN3Q1/1PP3PP/2K4R b - - 2 19,d8a5 h6g7 a5e5 g7f6 e5g3 h2g3,1776,ab
DNDxd,r4rk1/3nb2p/ppqp1ppB/4p3/1Q5N/8/PPP2PPP/2RR2K1 b - - 1 20,f8d8 b4b3 d6d5 d1d5 c6e6 d5d7 e6b3 d7d8,1769,fe
KEGhM,3rqrk1/pp1nb2p/2p2n2/2PpNB2/PP1P2p1/8/1BQ2PP1/1R3RK1 w - - 2 19,f5g4 d7e5 g4e6 e5f7,1747,ve
Gj20V,r4rk1/1ppb1ppp/1pqp4/3n4/1PPP4/P2B1P2/6PP/2BQ1RK1 b - - 0 18,d5f6 b4b5 c6c4 d3c4,1704,ge
3BCPp,R7/P4k2/6p1/r4p2/4p3/3p2P1/3K1P2/8 b - - 0 43,a5a6 a8h8 a6a7 h8h7 f7f6 h7a7,1713,en sp
3XRzJ,3r1r1k/2p3p1/p1p1Q2p/2q1P3/8/2P5/P4PPP/3RR1K1 w - - 1 22,d1d8 c5f2 g1h1 f2e1,1722,en ga gr mt
EjACs,1kr4r/1pp2pp1/p7/P7/R2NqB2/2P3P1/1P5P/5RK1 b - - 0 23,b8a7 d4b5 a6b5 a4e4,1725,ab
LvrIX,r1bq1rk1/5p2/p1pp3p/4p1p1/1PB1n3/P2Q2B1/2P2PPP/R4RK1 b - - 1 16,e4g3 d3g6 g8h8 g6h6,1725,fe
1mQ6M,8/3b4/1KPkp3/8/3p3p/4B3/8/8 w - - 0 70,c6d7 d6d7 e3d4 d7d6,1789,en ve
8NPrI,8/pp6/2p1k2p/3pP1p1/PP1K4/7P/1P4P1/8 w - - 0 37,b4b5 c6c5 d4c5 e6e5,1741,al en
HenXG,rnbq1rk1/p3bppp/1p6/2P5/2Pp4/3P4/P1N2PPP/RNBQR1K1 b - - 0 13,b6c5 d1f3 d8d7 f3a8 b8c6 e1e7,1791,ge
4j29X,3k4/1K5R/P2p2p1/1B5b/5P2/1P2qn2/8/8 b - - 5 56,f3d4 h7h8 d8e7 h8e8 e7f6 e8e3,1731,en sp
Hv2XG,2k1r2r/p1pq3p/PP3p2/3n4/3n2p1/2Qp4/3N1PPP/R1B1R1K1 w - - 1 21,b6a7 e8e1 d2f1 d4e2 g1h1 e1f1,1739,al ga gr mt
9iM2n,1R6/5pkp/PB2p1p1/3b4/4p3/7P/1r1r1PP1/R5K1 b - - 0 28,e4e3 b6d4 d2d4 b8b2,1721,ab al en
14vBe,5rk1/2R2pbp/p2p2p1/3qn3/5Q2/1P3N1P/P4PP1/1B4K1 w - - 0 28,f3e5 d5d1 g1h2 g7e5 f4e5 d6e5,1770,fe ga
Kcl5V,r2qkb1r/1pp2Bpp/p2p1n2/4n3/4P1b1/3P1N2/PPP3PP/RNBQ1RK1 b kq - 0 8,e8f7 f3e5 d6e5 d1g4 f8c5 g1h1,1734,ab fe ve
46hA2,r4rk1/pp3pp1/4bb2/1nPq3p/2Qp1B2/PN1P1N1P/1P3PP1/1K1RR3 b - - 5 20,d5f3 g2f3 e6c4 d3c4 b5a3 b2a3,1781,ge
JPtqm,r1k3q1/pp1b2R1/2p3p1/4Q2p/P6P/8/1PP2PP1/1K6 b - - 7 30,g8d5 e5d5 c6d5 g7g8 c8c7 g8a8,1746,en sp
9wqrh,4rk2/2Qb1p1q/3p3p/p2P4/P1P4N/K1P4P/5r2/6R1 b - - 0 34,h7c2 c7d6 e8e7 d6h6 f8e8 g1g8,1778,ga gr mt
5yZo8,r1b3nr/pp3ppp/2nk4/2bN4/8/6PB/PP2PP1P/R1B1K1NR w KQ - 3 10,c1f4 d6d5 e1c1 d5c4,1783,ve
MmmXE,r1b2rk1/4ppbp/p2p2p1/3N4/2p1PP2/P4N2/1PPB1qPP/R2Q3K b - - 1 18,e7e6 d2e3 e6d5 e3f2,1762,ge
IHvAe,r4rk1/pbp1bppp/1p2pn2/6B1/3P4/2PB1P2/q3N1PP/1R1Q1R1K b - - 1 17,a2d5 g5f6 e7f6 d3e4 d5d7 e4b7,1790,sp
LAeTT,1Q3bk1/5ppp/2pr4/2N5/3p4/1P4P1/q4P1P/4R1K1 b - - 3 33,d6f6 b8f8 g8f8 c5d7 f8g8 e1e8,1721,al en ga gr mt op
DxgJ4,3rr3/5pkp/2pNb1p1/q2pPpN1/p1pP1P2/Q7/P1P3PP/1R4K1 b - - 9 29,e8e7 d6f5 e6f5 a3e7 d8d7 e7f6,1726,ab
IdiVN,r3r3/7k/1p4p1/p1b3Rp/2P1q2P/P1Q1P3/1P2KP2/6R1 b - - 3 27,e8e6 g5h5 h7g8 c3h8 g8f7 h5h7,1776,fe mt
A7cKE,8/8/7p/ppk1pp2/7P/PP1K1PP1/8/8 b - - 0 49,h6h5 g3g4 f5g4 f3g4 h5g4 h4h5,1760,en ve
8r8mG,3r3k/3Q2p1/p5q1/1p3r1p/2p1N2b/P1P2P1P/1P4P1/R4R1K w - - 6 32,d7b7 f5f7 b7f7 g6f7,1721,ge
5ijwW,5r2/1pp1rp1p/p2b2kP/4p1P1/N7/P3P3/1PB5/2K3R1 b - - 2 25,f7f5 g5f6 g6f6 g1f1 f6g5 f1f8,1790,ab al en sp
3FqDU,1k1r3r/pp3pp1/2p4p/4R3/6B1/1Q2R1P1/PPP2qP1/2K5 w - - 0 23,e5e7 f2d2 c1b1 d2d1 g4d1 d8d1,1790,gr mt op
ASKNA,2r1r3/1b1q1k2/p1NbRPp1/3P4/2P5/2B5/5PB1/2nQ2K1 b - - 1 30,e8e6 d5e6 d7e6 g2d5 b7c6 d5e6,1736,al fe
MhURs,r3k3/ppp1qB1p/3p4/2b1pQr1/4P3/3P4/PPP2PPP/R3K2R b KQq - 0 14,e7f7 f5g5 f7f2 e1d1 c5e3 g5h5 e8e7 h5e2,1756,ve
4YrNq,r4rk1/1pp3pp/p2b4/3Ppp1b/4P2q/2N1BP2/PPP1K1R1/R5Q1 b - - 1 18,h5g6 e3g5 h4h5 g2h2 f5e4 h2h5,1733,ge
8aYhZ,8/1q4kp/1P6/1Q6/3p4/4p1P1/5K1P/8 w - - 0 47,f2e2 b7g2 e2d3 g2f1 d3d4 f1b5,1723,en sp
LbEVE,2k4r/ppp2ppp/1qp3b1/2b5/8/2P5/PP2QPPP/3RRK2 b - - 3 16,f7f6 e2e6 c8b8 e6e8 h8e8 e1e8 g6e8 d1d8,1791,gr mt op
2BAzO,8/5p2/4pPk1/3pP1Pp/2p4r/2R1RK2/8/8 w - - 0 53,f3g3 h4g4 g3f3 d5d4 c3c4 d4e3,1789,en ga
6nagn,rnb2rk1/1pp2ppp/p7/3P2q1/2B3n1/2N3K1/PP1PNPP1/R1BQ1R2 w - - 3 11,d2d4 g4e3 g3f3 c8g4,1778,ab
5RHTv,1k2R2r/pprP4/1p3n1p/1q3pp1/8/1P4QP/P4PP1/4R1K1 b - - 2 30,h8e8 e1e8 f6e8 d7d8q,1741,en fe mt
4v3SG,1r4k1/pp4pp/8/2p1NP1b/2P1BP2/1Pb1R3/P2r2KP/5R2 w - - 7 35,f1f2 d2f2 g2f2 c3d4 e4d5 g8h8,1773,fe ve
8FqXv,1r4k1/2qbbppp/Q3p3/3p4/8/5N2/PPP2PPP/2KRR3 w - - 1 19,e1e3 d7b5 a6b5 b8b5,1737,ge
1rRR8,3r1rk1/p4qpp/2p2p2/8/1bP2Bn1/1NN2QPb/PP3P1P/2R1R1K1 b - - 3 20,f7c4 e1e4 c4f7 e4b4,1717,sp
BaLWw,6k1/pp1q1ppp/1np2p2/5N2/3P4/2P1Q2P/PP3PP1/6K1 b - - 0 22,b6d5 e3g3 d7f5 g3b8 f5c8 b8c8,1731,en gr mt op
1Lxwu,8/8/1r5p/R3k3/5NKP/6P1/5r2/8 b - - 6 51,e5d4 a5a4 d4c3 f4d5 c3b3 d5b6,1781,en ga
LpMdd,r3r1k1/2p2ppp/b1p5/p1B5/2P5/2qB1P2/P1P3PP/3R1Q1K b - - 6 18,e8e5 c5d4 c3d4 d3h7 g8h7 d1d4,1725,ab op
DsDdS,8/p7/8/5p1p/P1Bn1k2/7P/5PK1/8 w - - 2 36,c4b5 d4b5 a4b5 h5h4,1736,en ve
5axdw,q4k1r/3bbp2/3ppn2/8/2Q1PB2/8/PKP3PP/3R1B1R w - - 0 21,f4d6 e7d6 d1d6 a8b8 b2a1 b8d6,1756,al ga
Epc2M,2r1r1k1/pp2npb1/q1pR1n1p/8/1PN3pP/P1N3B1/5PP1/2R2QK1 b - - 1 28,e7f5 b4b5 c6b5 d6a6,1740,ge
31rsF,r4rk1/p4pp1/2p1p2p/3p2q1/3B2P1/P2Q4/1PP2P1b/1K1R3R b - - 1 21,h2e5 h1h5 g5g4 h5e5,1726,sp
8wmbn,5rk1/5r2/p3Q3/1p6/3q4/8/PP3PPP/1B2R1K1 w - - 3 27,b1g6 d4f2 g1h1 f2e1 e6e1 f7f1 e1f1 f8f1,1722,en ga gr mt op
6MaCY,r3kb1r/1ppqnp2/p2p3n/3Pp2p/2P1P1pN/6N1/PP3PPP/R1BQ1RK1 w kq - 2 13,g3h5 h6g8 f2f3 h8h5,1738,ab
7tweC,5n2/R7/3k2p1/6Np/1R3K2/2P3P1/PP1r1r2/8 w - - 2 39,g5f3 f8e6 f4e3 f2e2,1734,en fe mt
LiPZd,8/4k3/7p/p3K1p1/P2R2P1/1r5P/8/8 w - - 0 45,d4d6 b3e3 e5d4 e7d6 d4e3 d6c5,1735,al en ve
GXuDk,3r1rk1/p3pp2/1pnp2pp/2p3Nq/2P2Pn1/PP2P1PP/1Q1PN1R1/R5K1 b - - 1 23,g4f6 g3g4 h5h4 g5f3 h4h3 g2g3 h3g4 g3g4,1789,ge
1maAt,2R5/6pk/3p1r2/3Pp2B/1B5b/4nPp1/8/6K1 b - - 4 36,h7h6 c8h8 h6g5 b4d2 f6h6 d2e3 g5h5 e3h6,1725,en fe sp
KLWdv,2rr2k1/5pp1/p6p/8/1b2N2Q/2N1P3/Pq1B1PPP/2R3K1 w - - 2 28,c1b1 b2b1 c3b1 c8c1 d2c1 d8d1,1756,gr mt op
KywjF,2q4r/pp1b1pk1/2pb2r1/3p1NQ1/8/2P4P/PP2B1P1/R4R1K b - - 0 32,g7f8 g5g6 f7g6 f5d6 f8e7 d6c8,1791,ab
2JlI8,4q1k1/R4rb1/Q5p1/2pP2Pp/1p2p2P/8/1PP2P2/6K1 b - - 2 29,e4e3 a7a8 e3f2 g1f1 e8a8 a6a8,1789,en fe ve
GMHKW,2kr4/2p2ppp/1p3r2/p2Pp3/P1P1q3/R3B3/1Q3P1P/2R2K2 w - - 4 25,e3g5 e4h1 f1e2 f6f2 e2f2 h1h2,1739,al op
9ZxKX,2kr1bQ1/1b1p1pp1/p1n1p3/1pp3Pq/8/2PP1N2/PP2PP2/RNB1KB2 w Q - 0 14,b1d2 c6e7 g8f8 d8f8,1770,ge
14Yvl,r2q2k1/ppp4p/3p2R1/3Pp3/2P1QrP1/5P2/PP2K3/R7 b - - 0 20,h7g6 e4g6 g8f8 a1h1 d8f6 g6f6 f4f6 h1h8 f8e7 h8a8,1748,en sp
MP351,5r1k/pQ5p/3p2pb/2qB4/4P3/2P1P3/PP4PP/4R1K1 w - - 2 24,b7e7 c5e3 e1e3 h6e3 g1h1 f8f1,1787,en gr mt op
EJqCE,rnbq1k1r/ppp3pp/5n2/4N3/4P3/8/PPPP1KPP/RNBQ3R w - - 1 8,h1f1 d8d4 f2e1 d4e5,1712,ga
Ak6j6,2r4k/3R3p/1p5b/p3Np2/2r1p3/7P/PP3PP1/3R2K1 b - - 1 27,c4c1 e5f7 h8g7 f7d6,1741,ab en ga
9HqsY,8/5kp1/p2q3p/3P4/3Q4/6P1/2P4P/6K1 w - - 1 36,d4f4 d6f4 g3f4 a6a5 g1f2 a5a4,1718,en ve
Kobp5,4r1k1/pp3pp1/3q3p/3pr3/P2R4/7P/1P1Q1PP1/3R2K1 w - - 0 22,d4d5 e5d5 d2d5 e8e1 d1e1 d6d5,1719,al en
5rsPS,r1bqk1nr/ppp2ppp/4p3/n3N3/2PPp3/8/PP3PPP/RN1QKB1R b KQkq - 1 8,f7f6 d1h5 g7g6 e5g6 h7g6 h5h8,1792,fe ge
5bvEP,3q1k1r/p1pbn1pp/Qb3p2/5P2/4B3/BP2P3/P4K1P/3R4 b - - 2 26,d8c8 a6c8 d7c8 d1d8 f8f7 d8h8,1791,fe sp
DnvI3,r1k5/pppnRppp/5n2/5Q2/3P4/5P2/P1P2K1P/qN6 b - - 0 18,a1b1 f5d7 f6d7 e7e8,1752,en gr mt op
FekgM,8/4k3/5pp1/1qbQ4/4PP1P/6P1/7K/7N w - - 3 44,e4e5 c5g1 h2g1 b5d5,1767,ab en
JQOmf,8/5Q2/3k1pK1/3p4/4r1p1/8/6P1/8 w - - 4 60,f7f6 e4e6 f6e6 d6e6 g6g5 e6e5 g5g4 e5e4,1722,en fe ve
HeBf9,3r1b1r/1b1pk3/pNq1ppQn/8/5P2/PN2B1P1/1PP4P/3R1RK1 w - - 1 23,g1f2 c6f3 f2e1 f3e3,1755,al mt
9YCDE,1r2r2k/pQp3pp/2n3q1/4pp2/8/2PPN2P/PP3PP1/R2R2K1 w - - 1 22,b7c7 e8e7 c7b8 c6b8,1716,ge
J6eGR,5k1r/p1q3pp/4Qp2/4n3/1P1RP3/P7/2P3PP/6K1 b - - 0 30,c7b6 e6b6 a7b6 d4d8 f8e7 d8h8,1783,en sp
6LdXR,2b4k/7p/pq6/1p1R2p1/5p1Q/1P3N2/1P2rPPP/6K1 w - - 0 33,h4g5 b6f2 g1h1 e2e1 f3e1 f2e1,1740,en gr mt
JJc2y,r5k1/pp4pp/3p1n2/8/8/PnNK1P2/1PrP2PP/R1B4R w - - 3 19,a1a2 c2c1 h1c1 b3c1 d3c2 c1a2,1714,ga
Fqi92,3rr1k1/pp3pbp/2p3p1/5q1N/8/P1P2Q1P/1P3PP1/1RB2RK1 b - - 0 20,f5b1 h5g7 g8g7 c1h6 g7h6 f1b1,1709,ab al
MpLNp,8/6pk/5p1p/8/P4q2/KP6/2Q5/8 b - - 2 45,h7g8 c2c4 f4c4 b3c4 g8f7 a4a5,1709,en ve
12Dpj,2kr1b1r/pp3p2/2p3p1/q2pPp1P/4nP2/1P3Q2/PBPP2B1/1K1R3R b - - 2 18,e4d2 d1d2 a5d2 b2c3 d2c3 f3c3,1796,ge op
5yDaf,5rrk/6bq/p1Q4p/2ppp3/6R1/2P5/PP1N1P2/6RK w - - 1 32,c6d5 f8d8 d5f3 d8d2,1738,sp
9KXDa,6k1/4pp1p/Q3b1p1/8/8/4B3/P1q2PPP/1rR3K1 w - - 2 26,a6a3 c2d1 c1d1 b1d1,1701,en gr mt op
GmCEs,2k5/pp2rp2/8/1BN2r1n/P1PP2p1/4n3/6P1/R3R1K1 b - - 0 28,h5f4 e1e3 e7e3 b5d7 c8d8 d7f5,1762,ga op
CdRrO,8/8/p5p1/3k1p1p/4p2P/3pN2K/2rP2P1/r1BR4 b - - 5 45,d5d4 e3c2 d3c2 c1b2 d4d3 d1a1,1741,ab en ga
0w1rl,1k1r4/pp6/8/3p4/3QRPp1/1P3q2/P1P3p1/2KR4 b - - 0 34,f3e4 d4e4 d5e4 d1d8 b8c7 d8d1,1743,ab en ve
2IHe0,2k1r2r/p5Q1/2p5/8/1P6/3P4/2P1qPP1/R4RK1 w - - 5 34,a1a7 e2f1 g1f1 h8h1,1724,al en mt op
6NUhL,r2r3k/1p3Qp1/1pp2n1p/3p1qN1/1P3P2/P2P3R/6PP/R5K1 w - - 1 22,g5e6 d8d7 f7d7 f6d7,1700,ge
88tbn,2kr4/pp3p1p/5p2/8/2B1Pb2/1P3P1P/P1K5/R7 w - - 0 20,c4f7 d8d2 c2c3 d2d7 f7e6 f4e5 c3c4 e5a1,1734,en sp
1x6FF,Qn3rk1/p5pp/b1p5/3pN3/3P4/8/PPP2qPP/R3R2K w - - 2 19,a8a7 a6f1 a7f7 f8f7 e1f1 f2f1 a1f1 f7f1,1736,gr mt
FSXNu,r1b2rk1/2p3pp/p1pb4/3pn3/4pP2/PP2P1qP/1BPNB1P1/R2Q1RK1 w - - 1 16,f4e5 c8h3 f1f8 a8f8,1789,fe
3Smzs,8/p6p/3k3P/1p3pp1/1P1K4/P1P3P1/8/8 b - - 0 32,f5f4 g3f4 g5f4 d4e4 d6e6 e4f4 e6d5 f4f5,1780,en ve
Lzd2l,6rk/1b2bp2/pq1p4/1p6/1P1pPPrP/P2P1Q2/5B1K/2R3R1 b - - 3 32,g4g1 f3h5 h8g7 c1g1 g7f8 h5h6 f8e8 g1g8,1780,al
0AlSg,5r2/2p1k2R/pp3b2/4p3/8/2P1P3/1nBBKP2/8 b - - 1 35,f8f7 h7f7 e7f7 c2b3 f7f8 d2c1 b2a4 b3a4,1718,al en ge
9UlP7,r7/pp1k1p1p/3pr3/2p1n1B1/2P3P1/7P/PP3P2/R3KB1R w KQ - 3 22,b2b3 e5f3 e1d1 e6e1 d1c2 e1a1,1709,ab ga sp
Gdz2s,3r1rk1/ppp2ppp/8/2P1p3/3nn1b1/NB6/PPP2PPP/R1B2RK1 w - - 0 13,f2f3 d4e2 g1h1 e4f2 f1f2 d8d1 f2f1 d1f1,1794,gr mt op
3VONj,8/8/p3R1pp/P7/5rPk/7P/8/6K1 b - - 4 51,g6g5 g1g2 h6h5 e6h6 f4g4 h3g4,1782,en fe
4bc9J,5r2/2R4p/1p1p4/p5PP/1kP2P2/8/8/6K1 w - - 1 40,g5g6 h7g6 h5g6 f8f4 g6g7 f4g4 g1f2 a5a4,1793,en ve
8TsWO,Q1b1r1k1/p2qbp2/2n2p1B/1N6/3p4/8/PPP2PPP/4RRK1 w - - 3 18,b5a7 c8b7 a8b7 d7b7 a7c6 b7c6,1788,ge
2iXWj,8/p1R4p/R7/3rkp2/2p1b1p1/4P1P1/2r2P1P/5BK1 b - - 13 32,d5d1 c7e7 e5d5 e7d7 d5c5 d7d1,1762,en sp
7fPb1,7R/pb6/kp3Q2/3p1n2/P4r2/1P6/1BPb2PP/4r1RK w - - 5 38,b2e5 e1g1 h1g1 d2e3 g1h1 f4f1,1782,al gr mt
IwCBI,2r3k1/1brq1pp1/p3p2p/1p2PP2/1P1p4/PB1Q3P/2P1R1P1/5RK1 b - - 0 26,e6f5 e5e6 f7e6 b3e6 d7e6 e2e6,1727,ga
KXWRp,r2qkb1r/ppp2ppp/2n5/3pP3/4n1b1/3BBN2/PPP2PPP/RN1Q1RK1 b kq - 0 7,c6e5 d3e4 d5e4 d1d8 a8d8 f3e5,1709,ab
5Yj61,r1bq1rk1/2p1bpp1/1pn1p2p/8/3P4/P2BBN2/1P1Q1PPP/R3K2R w KQ - 0 14,d3c2 e7b4 a3b4 a8a1,1771,fe
MpwIY,8/8/6p1/3kBp1p/3P1P1P/8/n1K5/8 b - - 10 55,d5e4 c2b3 a2c1 b3c4,1709,en ve
CV9nf,8/2r3k1/3p2p1/3P3p/5P2/6PB/1Rp4r/2R2K2 b - - 0 35,h2h3 f1g2 h3g3 g2g3,1703,en ge
EzcsH,r2qk3/3p1p2/4p3/pBBnP3/3P1Pp1/P1QK1R2/7r/6R1 b q - 2 30,d5c3 g1g4 f7f5 g4g8 e8f7 g8d8 a8d8 d3c3,1731,sp
876qc,r3r2k/ppp3p1/1b3pQp/8/3qN3/8/PP2RPPP/4R1K1 w - - 4 26,e4f6 d4f2 g1h1 f2e1 e2e1 e8e1,1775,gr mt
26qwp,5k2/pp3pp1/2p5/4b1r1/2P1q3/7Q/P5N1/5R1K b - - 6 33,g7g6 h3h6 f8e7 h6g5,1748,en ga
CQjhf,r2q3k/pp1brpp1/7p/3N4/3Q4/6P1/PP2PPKP/R4R2 w - - 0 18,d5e7 d7h3 g2h3 d8d4,1750,ab
Ck8c6,2kr3r/1p3pp1/p2q4/2p2P2/P2b4/2N2bN1/BP4PP/R4Q1K w - - 0 26,f1f3 h8h2 h1h2 d8h8 f3h5 h8h5,1753,al fe mt op
CVR6z,2r5/8/1pPp1k1p/p2Pp2B/P1P1P1P1/6K1/8/8 b - - 2 49,c8d8 g4g5 f6g5 h5g4,1748,en ve
82hHE,rn3rk1/pp1bbpp1/3ppn1p/8/2BNP2B/P1N2Q2/1qP2PPP/R3R1K1 b - - 1 12,f8c8 e1b1 b2a1 b1a1,1778,ge
8iFH0,6k1/pp4pp/4p1p1/2qpP3/8/2P2r1P/PPQ5/R3RK2 w - - 0 23,f1e2 f3f2 e2d1 f2c2,1701,en sp
GWMaK,5rk1/ppp3p1/3rp1pp/2q4N/8/6Q1/PP3PPP/3R1RK1 w - - 0 24,g3g6 c5f2 g1h1 f2f1 d1f1 f8f1,1707,al gr mt
3xCnS,r1q2r1k/1pp3pp/p1nb1p2/3Q4/3P3B/P7/1PP1NPPP/R3K2R w KQ - 1 15,e1g1 c8g4 h4g3 g4e2,1746,ga
Fm1C0,r2qkb1r/pppnpp1p/1n4p1/3PN3/2P2BP1/5Q2/PP3P1P/1R2KB1R b Kkq - 0 11,f8g7 e5f7 e8f7 f4c7 f7e8 c7d8,1730,ab
Hqxqs,5nk1/5p2/4p1p1/2R1P3/P2P1b2/5Bq1/1P6/3Q3K w - - 0 44,c5c2 g3h3 h1g1 f4e3 c2f2 h3g3,1711,en fe
3tusI,8/7p/6p1/N2n1p2/p1KP3P/5PP1/kP6/8 b - - 7 45,a2b2 c4d5 b2c3 a5c4,1738,en ve
Jz0Zu,r2q1rk1/1pp1b1p1/p1n2n1p/3pp3/3PP3/1Q2BN1P/PP1N1PP1/R4RK1 w - - 0 14,b3b7 c6a5 b7a8 d8a8,1702,ge
1UpJI,8/8/7p/1p4p1/5pK1/5P2/N1r2k2/7R b - - 5 64,c2a2 h1h2 f2e3 h2a2 h6h5 g4g5,1743,en sp
LtkFC,2r4k/p5pp/3q1pb1/4p3/1PBn4/P6Q/1B3PPP/2R3K1 b - - 2 28,c8c4 h3c8 c4c8 c1c8 g6e8 c8e8 d6f8 e8f8,1791,gr mt op
Cpqe9,2r3k1/pp3r1p/3p2p1/q2Np3/3nP3/2b3Q1/PP3PPP/R2R2K1 w - - 0 22,d5c3 c8c3 b2c3 d4e2 g1h1 e2g3,1702,ga op
8uxqX,r1bq2k1/pp2rp2/5bpp/1P1N4/P7/5BP1/4P2P/R2Q1RK1 b - - 0 19,f6a1 d5f6 a1f6 d1d8,1768,ab
7k1Wc,1r1q3r/p1p2kp1/2Qb3p/2pPR3/2P5/8/PP3PPP/4R1K1 b - - 0 20,d6e5 c6e6 f7f8 e1e5 d8f6 e5f5 f6f5 e6f5,1730,en fe ga
DxLpA,3r1rk1/pp3pp1/1n2p2p/4P3/3PQP1P/qBP5/P3K3/6RR b - - 0 22,a3b2 b3c2 f7f5 e5f6 b2c2 e4c2,1783,fe ve
DGa3d,r4rk1/p4p1p/b3B1p1/2q5/4Q3/8/P1P3PP/3RR2K b - - 2 21,a8e8 e6f7 g8f7 d1d7 f7g8 e4e8,1737,al op
FDhrh,1r2r1k1/4nppp/1pp1qn2/p2p4/3P4/B1PBP3/P1Q2PPP/4RRK1 b - - 5 18,e7g6 d3f5 e6f5 c2f5,1749,ge
BK6Nt,1r3rk1/4qp1p/3pb1p1/8/4P3/2Q2BP1/1P3P1P/2R2RK1 w - - 1 25,c1b1 b8b3 c3d4 b3f3,1790,sp
1m4XI,4r1k1/p4ppp/1qp2b2/8/2P5/1PP1r1P1/P4Q1P/4RRK1 b - - 2 25,f6c3 f2f7 g8h8 f7f8 e8f8 f1f8,1774,gr mt op
8AnkT,r3kb1r/pp3ppp/4bn2/qN1p4/1n3B2/3Q1N2/PPP2PPP/2KR1B1R w kq - 8 12,d3a3 b4a2 c1b1 f8a3,1715,ab
GxEau,5Q2/2p2ppk/3p2qp/1p3N2/1P1PPnP1/2n2K1P/3N4/8 b - - 8 36,f4d3 f5e7 g6f6 f3e3 f6e7 f8e7,1713,en ve
BKT4h,6k1/ppp2p2/2b2Qpp/2q5/5P2/8/PPP3PP/3R2K1 w - - 1 25,g1h1 c6g2 h1g2 c5c2 g2g3 c2d1,1734,al en ga
4zf55,r1bn1r2/1p3pk1/p2p1qp1/2p1p1Np/2B1Pn1P/P1PPN3/1P3PP1/R2QR1K1 b - - 4 17,f4e6 e3d5 e6g5 d5f6,1790,ge
3LzCA,6k1/5p2/6p1/1P1QN2p/5P2/1n2K1PP/8/2q5 w - - 19 57,e3f3 c1h1 f3e3 h1d5,1796,en sp
1tuNG,5rk1/p3R1pr/1pp2RQ1/8/3q4/7P/P5B1/7K b - - 0 28,f8f6 e7e8 f6f8 g6e6 g8h8 e8f8,1700,al en gr mt
EMufN,7k/1q6/6Q1/p4p2/P1pPpPp1/2P5/6PP/6K1 w - - 3 37,g6f5 b7b1 g1f2 e4e3 f2e2 b1f5,1794,ab en
6XtF3,6k1/5p1p/4n3/4Q1pN/1P2P3/P2r3P/5qPK/1R6 w - - 3 33,b1c1 d3h3 h2h3 f2h4,1714,al en fe mt op
MkKfh,2r5/5ppp/3p4/Nk6/bp6/2b3P1/P1P2P1P/2KRR3 w - - 10 33,d1d5 c8c5 d5c5 d6c5 e1e7 b5a5 e7a7 a5b5,1752,en ve
4TD7X,r4rk1/pp2bppp/2p1pn2/4B3/3R4/5BP1/q1P1QP1P/4R1K1 b - - 1 18,a8d8 d4d8 f8d8 e1a1 a2a1 e5a1,1796,ge
K4Ynk,8/8/6p1/K1k5/R7/7P/Pr6/8 w - - 8 46,a2a3 b2b8 a5a6 b8a8 a6b7 a8a4,1735,en sp
MTwo3,3r1k2/3qN1pp/pp2Rp2/2p4Q/4P3/P4P2/1P1r2PP/R5K1 w - - 2 28,h5f5 d7d4 g1h1 d2d1 a1d1 d4d1,1733,gr mt
571WG,6k1/3r1pp1/4pn1p/6q1/Q7/5BBP/1P3PP1/6K1 b - - 0 29,d7d2 g3f4 g5f4 a4f4,1737,en ga
DzTYP,8/3r1kpp/2N1p3/1R1nPp2/1p3P2/1P4P1/P2K3P/8 w - - 3 40,b5b8 d5e7 d2e2 e7c6,1716,ab en
0Zxxr,6k1/q4pb1/4p2n/3pP2P/2rP1Bp1/3Q2N1/2PK2P1/5R2 w - - 7 37,f1b1 c4d4 b1b8 g7f8,1728,fe ga
CRIE1,6r1/4kp1R/2p3pP/p1p3P1/P1P2K2/2P5/8/8 b - - 4 40,e7e6 h7g7 g8b8 h6h7 b8h8 f4e4,1722,en ve
0U9eM,3r1rk1/4bppp/pq4b1/3B4/1p3P2/7P/PP4PB/3RQR1K b - - 0 23,e7f6 f4f5 g6h5 g2g4 h5g4 h3g4 d8d5 d1d5,1759,ge
4UXqC,r6k/1pp4p/p1n3q1/3N2p1/PPP5/N7/5QPP/1K3R2 w - - 2 27,f2f5 a8f8 f5g6 f8f1 b1b2 h7g6,1776,fe op sp
8H6fq,r5k1/1q2pp1p/3n2p1/3RN3/p4P1P/2Q5/BPP5/1K6 w - - 2 30,d5c5 b7h1 c3e1 h1e1,1700,gr mt
G395A,2r5/p1r2p1p/Pb2pk2/2Nn2p1/1P6/3N3P/4RPP1/2R3K1 b - - 1 37,d5b4 c5e4 f6e7 c1c7 c8c7 d3b4 c7c1 g1h2,1721,ab
F6QKS,r3k2r/ppp4p/2n1b1p1/2n1PpQ1/2B1q3/1P2P3/PBPP2PP/R4RK1 w kq - 1 15,c4e6 c5e6 g5f6 e8d7 f6f7 c6e7,1785,ve
Ddu4F,1r3rk1/2p1qpp1/2pp3p/p7/1PnNP1R1/P6P/R1P2QP1/7K b - - 1 27,c4e5 g4g7 g8g7 d4f5 g7h7 f5e7,1729,al ga op
LqkgS,r3r1k1/2pn1ppp/p3pn2/1p2N3/5P2/qPN3P1/P1PPQ1KP/3R1R2 b - - 1 16,b5b4 e5c4 b4c3 c4a3,1778,ge
LJHGQ,6k1/6r1/2Rq3p/Bp1P1b2/1P6/6P1/5Q1K/8 b - - 4 37,d6d5 c6c5 d5d6 c5f5,1752,en sp
JTGxy,3R4/kpQ2p2/p6p/6p1/4n3/P7/1q2rPPP/2R3K1 w - - 2 32,d8d7 e2e1 c1e1 b2f2 g1h1 f2e1,1785,ab al en ga gr mt op
D0mcr,5rk1/p1p3pp/1p1b4/8/3BrP2/P5PP/1P3R2/5RK1 w - - 2 28,f2d2 e4d4 d2d4 d6c5 f1d1 f8d8,1738,en fe op
4Z3kU,8/3R3p/6p1/8/P6P/1P2p3/2kr4/5K2 w - - 3 37,d7c7 c2d1 c7e7 e3e2 e7e2 d2e2,1741,en ve
FUrJz,2kr1b1r/pppb1ppp/2n5/1BqNP3/5B2/5N2/PPP2RPP/R2Q3K b - - 0 13,c5f2 f4e3 f2e3 d5e3,1780,ge
BRUGh,8/p6p/5p1b/6kq/1p6/1P2Q1P1/P4P2/6K1 b - - 0 42,g5g6 e3e8 g6g5 f2f4 g5g4 e8e2 g4g3 e2h5,1797,al en sp
LfOy2,5rk1/5ppp/2Qp4/3B4/2P1P3/8/2Pqb1PP/R5K1 w - - 2 27,c6d6 d2d4 g1h1 d4a1,1700,en ga gr mt
1vb2e,2k1rr2/ppp3p1/3b1q1p/3P1b2/Q7/P3B3/2P2PPP/R3R1K1 b - - 2 25,c8b8 e3a7 b8c8 e1e8 f8e8 a4e8,1781,ab
JFrIJ,2k1r3/ppp1q1p1/7r/4n3/3p4/1P1P1NQ1/P1P5/1K2RB2 b - - 1 25,h6e6 f1h3 c8b8 h3e6 e5f3 g3f3,1703,fe
8LXyY,2kr4/pp3p1Q/2p1p3/4P3/8/8/PqPr1PPP/R3R1K1 w - - 3 22,h7f7 b2a1 f7e6 c8b8,1732,en ve
85cv5,1kr4r/p4R1p/p1p3n1/1qPpP3/4b3/PPQ1B3/2P5/R3K3 b Q - 0 27,h8f8 a3a4 f8f7 a4b5,1716,ge
FqsdN,r7/pp4Qn/8/4k3/2P1p1PP/8/PKP5/4qr1R b - - 8 39,e5f4 h1f1 e1f1 g7f7 f4g4 f7f1,1710,en ga sp
4I1Z3,2r4k/p2Q2p1/1p3bP1/2r4p/7P/3N4/PPq2P2/K2R3R w - - 3 29,h1e1 f6b2 d3b2 c2c1 d1c1 c5c1 e1c1 c8c1,1706,gr mt op
B7iOB,1r2r3/4q1bk/2Pp2p1/1p1P3p/4pN2/1P2RnPP/R4B2/2Q4K b - - 4 29,g7d4 e3f3 e4f3 f2d4 e7e1 c1e1 e8e1 h1h2,1795,ab
I3YSy,r7/1ppq2k1/pbn1R1pn/3p4/3P4/P1N4P/1P3PP1/2Q1R1K1 b - - 2 24,a8f8 c1g5 d7f7 e6e7 c6e7 e1e7,1790,fe op
6ICsY,2k3nr/ppp2ppp/5r2/2bPq3/6B1/2N5/PPP3PP/R1Q2R1K b - - 0 15,c8b8 f1e1 f6f1 e1f1 c5d6 g2g3,1721,ve
D15q0,3r2k1/3r1pPp/q3p2P/2pnP3/6P1/1PB5/P4Q2/2KR1R2 b - - 4 26,d5c3 f2f7 d7f7 d1d8 f7f8 g7f8q,1737,al mt op
1EtNO,8/p3np1p/B1pk1p1b/1p1p4/3P3P/2P2NP1/PP2KP2/8 w - - 0 35,b2b3 d6c7 a2a4 c7b6 a4b5 c6b5 a6b5 b6b5,1709,en ge
LDByU,8/p3k1p1/r3r2p/4B3/2NP4/4K2P/P5P1/5R2 w - - 5 34,e3f4 e6f6 e5f6 a6f6 f4e4 f6f1,1794,en op sp
LDxte,4r3/pp1N1pkp/2r5/5p2/5b1Q/5P2/PPqp2PP/R2R3K w - - 2 26,h4f4 c2d1 a1d1 e8e1 d1e1 d2e1q,1798,gr mt op
McoDh,6k1/pp3p1p/2p3p1/2P2r2/5q1r/1P2RB1P/P6K/4RQ2 w - - 1 34,h2h1 f4g3 f3g2 f5f1,1738,ab
G7wtZ,3kr3/p1p4p/b2p4/8/5p2/1Pq2BP1/P3PK1P/R2Q3R w - - 0 20,g3f4 c3e3 f2g2 e8g8 g2f1 e3f3,1792,al fe
7Sqlu,1r4k1/2qnbp1p/2n1p1p1/p2pP1NN/2pP1B2/P1P4R/1r3PPP/R2Q2K1 b - - 8 25,g6h5 d1h5 b2b1 f4c1,1777,ve
54q2z,4B3/8/p2n1k1p/1p1b1p2/1P1Pp2P/P3P1K1/8/2B5 w - - 12 45,e8d7 f6e7 d7f5 d6f5,1759,en ge
1bNNa,8/pp6/3N2k1/2p5/2P4R/2KPn1P1/PP4r1/8 w - - 3 34,d6b7 e3d1 c3b3 g2b2 b3a3 b2b7,1758,en sp
FEdOw,4r3/6k1/pp1p2pp/8/2P1rp2/3Q1N2/Pq3PRP/3R1K2 w - - 0 33,d3d6 b2e2 f1g1 e2e1 f3e1 e4e1 d1e1 e8e1,1782,ga gr mt op
GnLQc,3k4/2rP2pp/5p2/PK6/2n5/5P2/1B1R2P1/8 w - - 1 44,d2c2 c4d6 b5b4 c7c2,1703,ab en
1JafF,8/p3rk2/2Q1pn2/7p/4Pq2/3K4/P1R4P/7R w - - 3 34,h1e1 e7d7 d3c3 d7c7 c6c7 f4c7,1780,en fe
M08qi,r7/4kp2/PR2p2p/2Kp2p1/8/5P1P/6P1/8 b - - 8 44,e7d7 b6b7 d7c8 c5b6,1727,en ve
4b5gu,rn3rk1/4p2p/1qp2npQ/4P3/p7/1p3P2/KPP1N1P1/3R1BNR w - - 0 19,a2b1 b3c2 b1c2 b6b3 c2d2 f8d8,1789,al
6ANwc,r4rk1/5pp1/4bn1p/ppp1p3/4P3/P1Nq3P/1P3PP1/RB2QRK1 b - - 1 17,d3c4 b1a2 c4d4 a1d1 e6a2 d1d4 c5d4 c3a2,1785,ge
C5YTp,6k1/2p3pp/5p2/pp6/3P3P/2P2PR1/Pr5r/R3NK2 w - - 2 28,g3g2 b2g2 e1g2 h2h1 f1e2 h1a1,1742,en sp
G9Q5U,5k1r/7p/p4np1/8/5P2/1BB3Q1/PPP1q1PP/3rR2K w - - 4 30,f4f5 e2f1 e1f1 d1f1,1776,gr mt op
IJhgP,4kr2/1R1bq3/p3p3/8/3P4/6QP/PPr3P1/6K1 b - - 0 34,d7c8 g3g6 e7f7 b7f7 f8f7 g6c2,1796,en ga
897zG,2kr1bnr/ppp2ppp/8/4P3/3B4/2NB4/PPP3bP/2KR2NR b - - 0 11,d8d4 d3f5 c8b8 d1d4 f8e7 f5e4 g2h1 e4h1,1746,ab
DUBi6,2kr3r/pp1bbp2/2n2npp/q2p4/2pP4/2P1BNPP/PPQNBP2/2KR3R w - - 1 16,c1b1 d7f5 c2f5 g6f5,1700,fe
04Ojj,8/1p3k1p/p3P1p1/2PP4/2K1b2P/8/1P3P2/8 b - - 0 35,f7e7 c4d4 e4b1 d4e5,1730,en ve
71Ixc,5r1k/pp4pp/4R3/2p5/3p1qP1/7P/PPK1Q3/3N4 w - - 0 28,e6e8 d4d3 c2d3 f4d4 d3c2 d4a4,1727,al en
7A1FY,r3kb1r/ppp2ppp/6b1/4q3/3pN1P1/3P3P/PPPB1P2/R2Q1RK1 b kq - 3 14,e8c8 f2f4 e5d5 f4f5 f7f6 f5g6,1701,ge
DpQlh,r2r4/p7/2Q1kp2/1P2p2R/6R1/P1Pq4/8/2K5 b - - 2 44,d3d6 h5e5 f6e5 g4g6 e6e7 g6d6,1750,en fe op sp
J7pzE,1R1r2k1/4Qppp/2p1p1b1/3r4/8/P2q2B1/5PPP/5RK1 b - - 1 23,c6c5 e7e8 d8e8 b8e8,1731,gr mt op
H7NBz,r1n1n3/2p2rbk/2Pp2Rp/pq1Pp2P/1p2PpNB/5P2/PP1QN3/2K3R1 w - - 0 28,e2g3 b5c5 c1b1 c5g1,1706,ga
D3cMC,4r2r/2p4k/p2b2R1/1p3pKp/8/1P3P2/P4P1P/6R1 b - - 2 27,e8e7 g6h6 h7g7 g5h5 g7f7 h6h8,1748,ab al en
78SwO,4r3/1R6/p7/1b3k2/1Kp5/2B5/8/8 w - - 27 75,b7b5 a6b5 b4b5 e8c8,1706,en ve
Hxv5s,8/3r2k1/p3q1pp/1pQpPp2/2p2P1P/P1P3P1/1P1R4/6K1 w - - 2 36,c5b4 e6b6 g1f1 a6a5 b4d6 d7d6,1757,en ge
5tazx,8/8/6p1/3k4/1Bp1p1P1/P1K5/5bB1/8 w - - 0 39,a3a4 f2e1 c3c2 e1b4,1708,al en sp
3BVk7,5rk1/R4ppp/8/8/6K1/3B1QP1/P4P1q/6r1 b - - 1 30,g1g2 f3f7 f8f7 a7a8 f7f8 d3c4 g8h8 a8f8,1798,al en fe gr mt op
DFIZZ,3qr1kb/7p/4N1pB/2p1P1P1/8/2Pp3Q/1r5P/5RK1 b - - 0 28,d8d5 e6c7 d5g2 h3g2 b2g2 g1g2,1799,ga
9aXBz,2rr4/4qp1k/pp2p2p/2pbP1p1/5PQ1/BP2P3/P2R2PP/2R3K1 w - - 2 26,f4f5 d5f3 g4f3 d8d2,1766,ab
1bxO7,8/7k/Q5p1/2K4p/7P/6P1/5q2/8 w - - 1 80,c5c6 f2f6 c6b7 f6a6 b7a6 h7g7 a6b6 g7f6,1798,en ve
8Cvrz,r3r1k1/pQp2pp1/3q3p/8/3Pn3/5P2/PP4PP/R3R1K1 w - - 1 20,e1e4 e8b8 b7a8 b8a8,1779,en ge
GkuQC,r4rk1/p4ppp/1qn1p3/4N3/1Q2P3/8/1R3PPP/4K2R w K - 0 19,b4b6 a7b6 e5c6 a8a1 e1e2 a1h1,1701,sp
Ip1MQ,2rk4/1R1n3q/2Q4p/p2pP3/1b1P4/2N5/P4PPP/1R4K1 w - - 1 20,c6d5 h7b1 c3b1 c8c1,1750,gr mt op
H1XRW,r3kr2/ppqb1pb1/3Rp1p1/1N4Np/2B1PP2/1Q5P/PPP3P1/2K4n b q - 2 18,d7b5 c4b5 e8e7 d6d7 c7d7 b5d7,1728,ga
5rU0S,k2r4/8/p3pp2/4b1p1/4Q2p/1P2B2P/3NqPP1/6K1 b - - 9 41,a8b8 e3a7 b8a7 e4e2,1722,ab en
5RQOM,r3r2k/1Q2P1p1/p6p/8/5p1q/2P5/P2R2P1/3R2K1 b - - 3 36,a8b8 b7b8 e8b8 d2d8 h8h7 e7e8q,1708,en fe op
0V4mL,2k2rr1/1pp3b1/p3p1q1/8/3PP2p/1B2Q2P/PP3PP1/3R1RK1 w - - 3 28,f2f3 g7d4 b3e6 c8b8,1792,fe ve
5b7sv,r4r2/1pp1n1k1/p1np2pp/4p3/4NPq1/3P2P1/PPPQN1K1/R6R b - - 3 18,e7f5 e4f2 g4e2 d2e2,1738,ge
5cb6d,3Q4/p6p/1p2N1k1/8/4b3/1P6/1KP3P1/4q3 b - - 0 34,e1f2 d8g8 g6f6 g8f8 f6e6 f8f2,1776,en sp
38Ma4,5r2/p5pp/6k1/3Q4/3b3q/4P3/PPPN2PP/R4bK1 w - - 0 23,d2f1 h4f2 g1h1 f2f1 a1f1 f8f1,1784,al en gr mt
LVy4n,r6k/1p2qr1n/1p1p1pBQ/nPp1p3/4P2B/P2P1b1P/2P2P1K/6R1 b - - 5 28,f7g7 g6h7 g7g1 h4f6 e7f6 h6f6,1720,ga
H898D,2k1r3/p6p/2p5/2p1b1P1/R6P/P3Nb2/1P3P2/R1BrK3 w Q - 5 28,e3d1 e5c3 e1f1 e8e1,1742,ab mt
CIk0s,2r3k1/1r6/b3RPpp/3p4/2n2PP1/8/P5BP/R6K b - - 0 32,b7b6 g2d5 g8f8 d5c4 a6b7 h1g1,1717,ve
02A3t,2q2bk1/4Q2p/p5p1/1p3pB1/8/5N1P/PP3PP1/6K1 w - - 1 30,e7a7 f8c5 a7c5 c8c5,1798,en ge
F9x4t,4r1k1/pp4pp/5r2/2pBqb2/8/1PP3R1/PB1Q2PP/6K1 b - - 0 24,f5e6 c3c4 e5f5 b2f6,1711,ab fe sp
Cr8Fk,2k1r3/6pp/1pr2pb1/p7/P4Q2/1B1q4/1P3PPP/R1B2RK1 w - - 0 26,a1a3 d3f1 g1f1 g6d3 f1g1 e8e1,1741,al gr mt op
Eqd5z,3r2k1/pq2nrbp/2pBP1p1/3p4/8/2PN4/PP4QP/R2N2K1 b - - 0 25,f7f6 d3c5 b7b6 d6e7 d8e8 e7f6 b6c5 f6d4 g7d4 c3d4,1786,ga
5lM12,r1b1kb1r/pp2pppp/2n5/8/8/2Q2N2/PP3qPP/R1BK1B1R b kq - 0 11,c8f5 c1e3 a8d8 d1c1 f2e3 c3e3,1711,ve
0V5Cw,r3r1k1/pp3ppp/2b5/8/3R4/P1BQ1PPq/1P5P/R5K1 b - - 2 22,e8e6 d4h4 h3h4 g3h4,1770,ge
5SVCg,r7/1p3B1p/p2R1Bn1/2p2k2/4q1p1/2P5/P5PQ/6K1 w - - 4 33,h2h7 e4e1 g1h2 g4g3 h2h3 e1h1 h3g3 h1h7,1777,sp
7kCpV,3rr1k1/1p3pp1/2P5/4b2p/p3nP2/P7/BP2n1PP/1RB2R1K w - - 0 27,f4e5 e4f2 f1f2 d8d1 f2f1 d1f1,1752,gr mt op
6lnPG,7r/2p2pk1/p5p1/2NP4/3P1qP1/P7/1P4P1/R2Q2K1 w - - 2 27,d1f3 f4d4 f3f2 h8h1 g1h1 d4f2,1700,al en ga
3myC9,r4rk1/1b3ppp/1p3q2/8/1Q1N4/P4N1P/1P3PP1/n1B1R1K1 b - - 3 23,a8c8 c1g5 f6g6 e1a1,1728,ab
CirCj,r1b2rk1/1pp2p2/p2p3P/2bBp2Q/4PqP1/3P4/PPP2PK1/R4R2 b - - 0 18,c8g4 h5g6 g8h8 g6g7,1792,fe mt
Bn3TO,8/2p5/5P2/3b1KP1/3k4/8/8/8 b - - 2 59,c7c5 g5g6 d5e4 f5g5 c5c4 f6f7 c4c3 f7f8q,1749,en ve
FvZ9F,q6k/1p4p1/p4n1p/8/3p1p2/P6P/1P1Q1PPK/R1B1r3 b - - 1 38,e1f1 d2e2 f1c1 a1c1,1725,en ge
3uPXY,3K4/6Rp/7P/r5Pk/8/8/8/8 w - - 17 68,g7h7 a5a8 d8e7 a8a7 e7e6 a7h7,1796,en sp
FJP05,5rk1/3R1ppp/1p3b2/p2Q4/5q2/2P2N2/PP2r1PP/3R2K1 w - - 4 32,d1d2 f4e3 g1h1 e2e1 f3e1 e3e1,1705,gr mt op
CIGl7,r2qk2r/1p2bp2/p1n4p/3pp3/N5pN/PQ4P1/1PP3PP/R4RK1 w kq - 0 19,b3b7 c6a5 b7b6 d8b6 a4b6 e7c5 g1h1 c5b6,1721,ga
3LtCO,8/3bkp2/pr1pp2b/2p4p/4P3/q1N2QPB/P1P1K2P/5R2 b - - 2 27,f7f5 c3d5 e6d5 f3a3,1769,ab
MlqU9,4rr2/1p1kq1bp/p1p1b1p1/P2p4/N2P1QP1/3B3P/1PP5/2K1RR2 w - - 2 23,a4c5 e7c5 d4c5 f8f4 f1f4 g7h6,1712,fe op
CTrst,r1b2rk1/p3ppbp/6p1/q7/2Q5/5P2/PPPB2PP/2KR1B1R b - - 8 17,g7b2 c1b2 a8b8 b2a1,1732,ve
6yT87,8/8/4Pk1p/5r2/6KP/8/2R5/8 b - - 0 54,f6e6 c2c6 e6d7 g4f5 d7c6 f5g6 h6h5 g6h5,1733,al en
H2VpB,2k1r3/pp1q2pp/3pp3/3n4/3Q1r2/3P4/PPPN1PPP/R3R1K1 w - - 1 18,d4a7 f4a4 a7a4 d7a4,1737,ge
F7LvP,2r5/3k1p2/4qn1P/1p1p4/p2P1B2/P3P3/1PQ2P2/3K3R w - - 3 27,c2d3 e6g4 d1e1 c8c1 e1d2 c1h1,1755,en sp
ImDLm,2r1r1k1/pb3ppp/2nQ4/1q6/3P4/2P5/PP1N1PPP/R1B2RK1 w - - 2 16,d2b3 b5f1 g1f1 b7a6 c3c4 a6c4 f1g1 e8e1,1789,al gr mt op
2W4b4,2Rnr1k1/5qp1/p6p/1p3p2/1P3P2/P5Q1/1B3PKP/8 w - - 2 31,g3d3 f7b7 g2g3 b7c8,1748,en ga
MPvPV,r1b1k2r/pppp1Bpp/2n4q/4p3/4P1n1/3PPNP1/PPP1Q2P/RN3RK1 b kq - 0 10,e8f7 f3e5 f7e8 e5g4,1716,ab
HqEuJ,3r2k1/1p3pp1/2p2P1p/8/4P3/2N4P/PPP2QPK/2q5 b - - 2 25,d8d2 f2g3 g7g5 g3b8 g8h7 b8f8,1797,en fe
MYWO3,rn1qk2r/1ppnbpp1/p5bp/3p4/3P2PP/P1N1PP2/1P1BN3/R2QKB1R w KQkq - 2 12,h4h5 e7h4 e2g3 h4g3 e1e2 g6h7,1718,ve
5O6MF,4r1k1/pp1Q1pp1/5q2/7p/2R5/1P3P1r/P6P/5RK1 b - - 4 26,f6e6 d7e6 e8e6 g1g2 h3h2 g2h2,1791,en ge
5sNMj,8/8/5Rp1/1kpp4/5P1r/P7/1PP1r2P/2R4K w - - 3 33,f6g6 e2h2 h1g1 h2h1 g1g2 h1c1,1754,en sp
AUGaR,2r2rk1/7p/pn2pqpQ/1p6/3P4/5N2/P4PPP/2R2RK1 w - - 0 22,f3g5 f6f2 g1h1 f2f1 c1f1 f8f1,1770,al gr mt
3joqp,4k3/1pp5/2n1Q3/8/1P6/2P3r1/P6r/3K4 b - - 9 52,e8f8 e6c8 f8f7 c8c7 f7e6 c7g3,1873,en ga
9iUNj,k2r3r/pR4pp/2P1p3/3nN3/8/1Q2q2P/PP2b1P1/2R4K b - - 1 23,e3e5 b7a7 a8a7 b3b7,1840,al mt op
KUsR7,3r1rk1/p5pp/1q2p3/4P3/4p3/3QR3/P1P2PPP/R5K1 w - - 0 20,d3e4 d8d4 e4d4 b6d4,1831,en ge
89uci,8/8/7k/6R1/5q2/6R1/5PK1/8 b - - 2 50,f4g5 g3g5 h6g5 g2g3 g5f5 g3f3,1812,en ve
LP8IH,r2qk1nr/1ppb1pp1/p3p2p/3pN2Q/3n1P2/P1NB4/1PP2PPP/R3K2R b KQkq - 1 11,d8f6 e5f7 f6f7 d3g6 e8f8 g6f7,1875,al fe op
FpzlH,r1br2k1/1p3pp1/1q3R1p/p3p2P/3P4/3Q4/PPB2PP1/2KR2N1 b - - 0 19,b6f6 d3h7 g8f8 h7h8 f8e7 h8d8 e7d8 d4e5 d8e7 e5f6,1804,ab op
7g4Nk,2r3k1/pp3p2/6p1/8/2qP1P2/7Q/P1P4R/2K5 b - - 5 39,g8f8 h3c8 c4c8 h2h8 f8e7 h8c8,1849,en op sp
8Rir2,6k1/6pp/8/1p2p3/1q1b4/3P1N2/2Q2PPP/r2R2K1 w - - 6 28,f3d4 b4e1 d1e1 a1e1,1813,en gr mt op
EgPtq,2k5/p1pr1p2/2p5/1p2Q3/4PB2/P1N4q/1P6/2R4K w - - 0 25,f4h2 h3f3 h1g1 f3e3 g1f1 e3c1,1853,en ga
GiVZi,r5k1/p3pr1p/3pN1q1/3P1p2/2pBb2Q/1P4PP/P7/R3K3 b Q - 5 28,c4b3 e6f4 f7g7 f4g6,1823,ge
4DLOO,8/6pp/1p2k3/1p4KP/1P3P2/P7/8/8 w - - 1 49,f4f5 e6e5 h5h6 g7h6,1831,en ve
LOrW1,7Q/1p2bkpp/p3b3/3q1p2/8/3B4/P1P2P1P/2KR3R w - - 0 25,h8h7 e7g5 f2f4 g5f4 d1d2 d5h1,1857,al fe
0lREq,2rq1rk1/1p2bpp1/p1np1n1p/4p2b/N3P3/1B2BN1P/PP2QPP1/2RR2K1 b - - 5 15,f6e4 e3b6 d8e8 e2e4,1814,ab
DOi5b,2r1k3/p7/3PKR1p/4P3/2r2p2/7P/7P/8 b - - 1 50,c4d4 f6h6 e8f8 h6h8 f8g7 h8c8,1887,en sp
KpsBZ,3r2k1/6p1/5Q2/p1p1pP2/1p2P1Rp/1P2q2P/PP6/2K3R1 w - - 3 36,c1c2 d8d2 c2b1 e3d3 b1a1 d2d1 g1d1 d3d1,1806,en gr mt
2oW8G,r3b3/pp2qpk1/2n3pp/4p3/2B1Q3/4PN2/PP1R1PPP/6K1 w - - 2 21,d2d5 f7f5 e4c2 c6b4 c2c3 b4d5,1809,ga
MpVik,r1b2rk1/pp2ppbp/2np2p1/q7/2P5/1PB1QN1P/P4PP1/2R1KB1R b K - 0 12,a5a2 c3g7 g8g7 e3c3 e7e5 c1a1 a2a1 c3a1,1864,al ge
EGYkQ,8/8/8/1p6/2n3R1/1k3P1P/3p2P1/3K4 w - - 4 50,g4c4 b5c4 d1d2 b3b2,1808,en ve
IKAer,8/pp3k2/2p2pr1/3p4/1P3q1P/2PQ2p1/P2n1PK1/R6R w - - 0 30,f2g3 d2e4 h1h3 f4f2,1885,en fe
M7t7u,8/pb6/4pk2/1pp2p2/2pPnP2/2P1P3/PP2KP1r/5QR1 w - - 4 31,g1g2 h2g2 f1g2 e4c3 b2c3 b7g2,1809,ab en
2uVb0,2k1r3/p1p2q2/Q1Rr3p/4b1p1/1P1p1p2/P6P/5PPB/3R2K1 b - - 2 24,c8d7 c6c7 d7c7 a6a7 c7d8 a7f7,1819,al op sp
HwBQx,3r1k2/p4p2/2q4p/5R2/5P2/2P3P1/PPQ4P/1K4NR w - - 2 28,c2b3 c6e4 b1a1 e4e1 b3d1 d8d1,1897,en ga gr mt
3Zs6q,3N4/8/p4k2/1p3p2/2p1bNp1/2P3K1/PP6/8 w - - 6 49,f4h5 f6e7 g3f4 e7d8,1890,en ge ve
FVfQQ,1k2n2r/2p1p1bp/ppn1P1p1/8/5B2/1RN2P2/2P2P1P/1R4K1 b - - 5 23,g7c3 b3b6 b8a7 b6c6,1869,fe
KrYy2,1r4k1/2r2p2/B3p1pp/3pNP2/p2P2P1/bq6/1P4QP/K1BR3R w - - 3 30,d1d3 c7c1 h1c1 a3b2 a1b1 b2c3 g2b2 b3b2,1884,ab ga mt
4FpsT,1r1k1r2/R3p2p/1p1pq1p1/8/4P3/2Q3P1/P5PP/2R4K b - - 0 33,b8c8 c3c8 e6c8 c1c8 d8c8 a7a8 c8d7 a8f8,1895,al en sp
KYrZj,5r1k/1p2r1pp/p2N2b1/3Qn3/1P3q2/P5N1/4RPPP/4R1K1 w - - 5 29,e2e5 f4f2 g1h1 f2e1 e5e1 e7e1 g3f1 e1f1,1807,gr mt
1jVit,r1b1rnk1/pp3pp1/2pb3p/7q/P2PB2B/4PN1P/1PQ2PP1/2R2RK1 w - - 1 17,f1d1 e8e4 c2e4 c8f5 e4f5 h5f5,1814,ge op
KxDbH,8/6p1/2pBkp1p/1b2P3/p3K1P1/2P2P2/7P/8 w - - 0 32,e5f6 e6d6 f6g7 b5c4,1850,en ve
6C15q,rn1qk2r/pp2b1pp/2p1Q1b1/6B1/6P1/3P4/PPP2P1P/2KR2NR b kq - 2 14,d8d7 d1e1 d7e6 e1e6,1845,fe
Il2BP,r3k2r/4pp2/n5pp/q1pP4/4N3/5N2/Pb2QPPP/R3R1K1 b kq - 1 16,b2a1 e4d6 e8f8 e2e7 f8g8 e7f7,1870,ab fe mt
9hTf0,r2kq1Q1/ppp1b3/3p4/3Np1P1/4P3/6n1/PPPP2Pr/R1B2RK1 w - - 1 20,d5e7 h2h1 g1f2 h1f1,1881,sp
HST2U,3r2k1/pp3pp1/3r3p/8/1P2p1Q1/P3P3/1q2NPRP/2R1K3 w - - 2 31,g4e4 b2d2 e1f1 d2d1 c1d1 d6d1,1805,gr mt op
AZ1WP,1Q6/8/8/3p4/4kNK1/2P5/3n2P1/q7 b - - 0 58,a1c3 b8e8 c3e5 e8g6 e4d4 g6d3 d4c5 d3d2,1840,en ga
C2EeJ,rb1q1r2/1b1n2p1/p3pnk1/1p1pPpN1/1P1P3Q/P1N5/5PPP/R1B2RK1 w - - 2 18,e5f6 f8h8 h4h8 d8h8,1810,ge
FrbRt,6k1/5R1n/2p1P3/2r2P2/4K3/8/8/8 w - - 3 52,f7h7 g8h7 e6e7 c5c1,1819,en ve
8f7JD,1r1q1k1r/p3n1pp/2Bb1p2/1p2R3/2PQ4/P7/1P3PPP/RNB3K1 w - - 2 16,e5e7 d6h2 g1h2 d8d4 e7e4 d4d6 c1f4 d6c6,1801,ab ga
7udxl,8/pppk4/3p3P/4p1r1/4P3/3PN2K/PPP1n3/7R w - - 3 29,e3f5 e2f4 h3h4 g5h5 h4g4 h5h1,1881,en sp
K3Q7H,3r2k1/Q3R1pp/2p3r1/3p1b1B/1P2p3/2q5/5PPP/5R1K b - - 1 32,g6g5 e7e8 d8e8 a7f7 g8h8 f7e8,1848,al ga gr mt op
FueiI,r1bk1b1r/1pqn2p1/p3p1Qp/3pP3/PPpP4/2P1B3/3N2PP/R3KB1R w KQ - 5 18,g6e6 d7f6 e6f6 g7f6,1877,ge
CKLcO,8/b7/8/8/4K3/6kp/2R5/8 w - - 6 51,c2e2 a7f2 e2c2 h3h2 c2c1 f2g1,1889,en ve
DTQyg,r2q1b1r/1b2n1kp/5pp1/p2p4/P3NP2/1B6/1PP3PP/R1BQ1RK1 w - - 1 16,e4c5 d8b6 c1e3 e7f5 c5b7 f5e3,1830,fe
IBcgI,5rk1/3q2pp/4R1p1/2r5/8/5PNP/Q5P1/7K b - - 0 35,c5c1 e6e1 d7f7 a2f7 f8f7 e1c1,1847,ab en
5MhyE,r4rk1/pppN2pp/6p1/8/3PQ3/2P4P/PP3qP1/4R2K b - - 4 25,f8e8 e4e8 a8e8 e1e8 g8f7 e8f8 f7e7 f8f2,1802,en sp
3SHHg,3r1rk1/1R3ppp/8/p4Q2/2P5/1P3B1P/q5PK/8 b - - 1 32,d8b8 f5f7 f8f7 b7b8 f7f8 f3d5 g8h8 b8f8,1809,al en gr mt op
IFPaP,4k1r1/1p6/3PK1pP/1P6/6P1/8/8/8 b - - 2 40,g6g5 d6d7 e8d8 e6f7 g8h8 f7g7 h8h6 g7h6,1853,en ge
2YXoP,8/8/8/5P1R/4K3/1r6/6kp/8 w - - 0 56,h5g5 b3g3 g5h5 g3h3 h5h3 g2h3,1855,en ve
62N1l,r2qr1k1/1b3pbp/pp4p1/3n4/1P1N4/P1NQP2P/5PPB/2R2RK1 w - - 0 20,c3d5 d8d5 f2f3 e8e3 d3e3 g7d4 e3d4 d5d4,1856,fe
8QpsH,2r3r1/pp3p1k/1q2p2p/3pPn1Q/3P4/2P2N1R/PP5P/R1B2b1K w - - 4 22,c1h6 f1g2 h1g1 g2f3,1860,ab ga
LJmWC,8/Q4K2/8/8/8/1P6/1kq5/8 w - - 0 46,b3b4 c2h7 f7e6 h7a7,1821,en sp
Av6ZT,r5k1/p1R3pp/8/3P1Q1b/8/3Pb2P/q5PK/8 b - - 3 24,h5g6 f5e6 g8h8 c7c8 a8c8 e6c8 g6e8 c8e8,1881,en ga gr mt
JTX2Z,r3nrk1/5ppp/pp6/q1npP3/5P2/1PB2B1P/P1RN2P1/5R1K b - - 5 23,a5a3 d2b1 a3a2 c2a2,1869,ge
81Mw1,8/8/5k2/8/1P6/P1Kp4/1n6/8 b - - 5 69,f6e5 c3b2 e5f4 b2c1 f4e3 c1d1,1898,en ve
9aTn6,r1b2rk1/1pqpbppp/p1n5/3B1P1Q/8/8/PPP2PPP/R1B1R1K1 b - - 2 15,e7f6 h5f7 f8f7 e1e8,1898,fe mt op
I3xRL,2kr2r1/pp1q1p1p/3bbp2/P2p4/1PnQ4/2P2N2/2B2PPP/RN2R1K1 w - - 5 18,d4a7 g8g2 g1g2 e6h3,1868,al op
Iv0SZ,8/ppp2pk1/3p2p1/3q1r2/3Pr1QP/1P3RP1/P5K1/5R2 w - - 1 29,f3f5 e4e2 g2g1 d5g2,1831,ab en mt
ALXCN,8/8/p1K5/1p4b1/1P6/P4k2/1B6/8 b - - 7 46,f3e3 b2c1 e3e4 c1g5,1851,en sp
M2w4Q,1r5k/1NR5/Q4npp/P2p1p2/3b4/4r3/6PP/5RK1 w - - 0 31,a6d6 e3e1 g1h1 e1f1,1807,ab al gr mt
5Yyq9,rn2k2r/p3bp1p/2p2pb1/qB2p3/3P4/1QP2P2/PP1BN1PP/R4RK1 b kq - 0 16,c6b5 b3d5 e8g8 d5a8 a5a6 a8d5 f8d8 d5b3,1818,ge
Lm0pQ,8/8/p2pk1p1/1p6/1P3KpP/P5P1/8/8 b - - 0 43,d6d5 f4g4 e6e5 g4f3,1898,en ve
0LuAt,r1b2rk1/1pQ2ppp/p7/4p3/P2qPn2/1B3P2/2P3PP/3R1R1K b - - 5 18,d4b2 c7f7 f8f7 d1d8,1851,fe mt op
MBKp7,r1b2kn1/pp1p1p1p/6p1/4p3/2qN4/4Q3/P4PPP/RN2K2R w KQ - 0 14,e3e5 c4c1 e1e2 c1h1,1838,sp
HL6Uz,6k1/2b3pp/2p2p2/2NpN1q1/1P1P4/2P2K1Q/r6P/7R b - - 2 29,c7e5 h3e6 g8h8 e6c8,1885,en gr mt
9atG9,5r1k/1p5P/2n2qp1/r2n4/3p2P1/pP1Q3N/P7/BK1R3R w - - 4 31,a1d4 c6d4 d3d4 d5c3 b1c2 c3d1 d4f6 f8f6,1804,ga
CfLSA,rnb2rk1/2p2pbp/p2p1qpB/1p1Pp2n/4P1P1/P1N2N1P/1PPQ1P2/R3KB1R b KQ - 0 11,h5f4 h6g5 f6g5 f3g5,1892,ge
1Tmoj,r3qbk1/1b4pp/pp3n2/2n5/P4B2/2N1P3/1P2QPPP/3R1RK1 w - - 2 17,f4d6 e8c6 e2c4 g8h8 f2f3 f8d6,1824,ve
JAtah,2N1kb2/r7/3p1p1p/2pPp1pP/2q1P1P1/1p3P2/6R1/1QKRB3 w - - 1 53,g2c2 b3c2 b1c2 a7a1 c1d2 a1a2,1831,fe ga
7LyRV,5RN1/p1pkP3/8/2pP4/2P2p2/8/PPK1q2P/8 w - - 10 38,c2b3 e2d3 b3a4 d3c4 a4a5 c4b4 a5a6 b4b6,1846,al en mt
GDgHu,4r1rk/pp3Q1p/2p5/3p4/6q1/b2P4/P2KN3/4R2R b - - 2 29,g4g5 e2f4 h7h6 e1e8 g8e8 f7e8,1895,ab ve
Gf0lf,4r1k1/1p3pb1/2q1b1pp/3p4/3P4/1Qn1PNP1/3N1P1P/4RBK1 b - - 6 22,c3e4 f1b5 e4d2 f3d2 c6c8 b5e8,1804,sp
CiQ6p,3r2k1/5pp1/4pn1p/2N5/3P1Q2/6R1/2q2PPP/1rR3K1 w - - 7 39,g3c3 c2d1 c1d1 b1d1,1853,gr mt op
0yIfp,4kbnr/pb2pppp/8/1p6/1npP2q1/4PN2/PP3PPP/RQB1KB1R w KQk - 7 11,a2a3 b7e4 b1e4 g4e4,1803,ge
B7mTs,2bqk2r/5p1p/p3pb2/2Bp1P2/2r5/2N1Q3/P1P3PP/2KR3R w k - 0 20,c3d5 f6g5 d5c7 d8c7 e3g5 c4c5,1884,fe
CvDOK,2kr3r/8/4p1bp/1p1p2pq/pPp1n3/P1P1BR1P/4B2N/R3Q2K w - - 6 28,f3f8 h5e2 e1e2 e4g3 h1g2 g3e2,1812,al ga op
6EhqI,rn3r2/2p2p2/p3pqpk/1p4R1/3p3P/1PP5/P2QKP2/6R1 b - - 1 26,d4c3 g5g6 h6h7 d2h6,1801,ab mt
2LRfd,8/8/3Pkpp1/R6p/5P1P/4P1P1/p4K2/r7 w - - 1 58,a5a6 a1h1 a6a2 h1h2 f2f3 h2a2,1811,en sp
8A85X,5rk1/5ppp/p7/1p1pqN2/1Pp1n1Q1/2P1P3/P5PP/5R1K b - - 8 32,e5c3 f5h6 g8h8 h6f7 f8f7 g4c8 f7f8 f1f8,1875,al en fe gr mt op
2lFBr,r1b5/ppp2Qbk/2np1qpp/5p2/3P1N2/2PBrP1N/PP4PP/R4RK1 w - - 2 17,f7c7 e3e7 f4d5 e7c7 d5f6 g7f6,1867,ge
KBMsl,6k1/1p4p1/7p/1pP5/5PK1/6P1/P7/8 b - - 1 39,g8f7 g4f5 b5b4 f5e5,1878,en ve
1hFFp,5r1k/pp1n2p1/1q1bRnQp/2p5/3P3P/2P5/PP3PP1/R1B3K1 w - - 0 21,d4c5 d6h2 g1h1 b6e6,1854,ab
Cfd5l,5k2/8/pp2p2p/5P2/4R3/1P2N2P/P4r1r/R2K4 w - - 4 40,e3g4 f2f1 e4e1 f1e1 d1e1 h2h1 e1d2 h1a1,1862,al en sp
FpDCi,5rk1/6pp/b1p2q2/p2pN3/P2P4/1PQ1P3/6PP/1R4K1 w - - 2 24,c3c1 f6f2 g1h1 a6f1 c1f1 f2f1 b1f1 f8f1,1820,en gr mt
M4pFI,3r2k1/Qpq2pp1/6bp/8/1PP1p3/P6P/2r1BPP1/R3R1K1 w - - 1 27,a1d1 c2e2 d1d8 c7d8 e1e2 d8d1 g1h2 d1e2,1882,ga op
7C4yx,r4rk1/1p2bppp/p1p1pn2/2PqN3/Q2Pb3/4B2P/PP4P1/2KR1BR1 b - - 0 15,f6d7 f1c4 d7c5 c4d5 c5a4 d5e4,1890,ge
JX0iI,8/1b6/8/1p1pP1k1/1P2pR1p/4K2P/6P1/8 w - - 1 52,e5e6 d5d4 e3d4 g5f4 d4c5 b7c8 e6e7 c8d7 c5d6 d7e8,1839,al en ve
IU68E,3r1r1k/1pQP3p/p5p1/3Bp2q/8/6p1/P2R3P/3R3K w - - 0 39,c7b7 f8f2 d2f2 h5d1 h1g2 g3f2,1869,al fe
4UOAG,1k5r/pq1rbpp1/1p1p2b1/3P2Pp/4PB1P/RN1Q4/1PK5/R7 w - - 3 28,a3a7 b7c8 c2d2 d7a7 a1a7 b8a7,1888,ab
591t5,4r2k/pR5p/3p1pp1/8/6R1/8/qPPQ1PPP/2K5 w - - 0 25,d2d6 a2a1 c1d2 a1e1 d2d3 e1d1 d3c3 d1d6,1871,en ga sp
Frz4b,5rk1/p4pp1/7p/3BpQ2/4P3/2q1B3/Pr3PRP/R3K3 w Q - 0 20,e1f1 c3d3 f1g1 b2b1 a1b1 d3b1 e3c1 b1c1,1896,gr mt
49R5t,r4rk1/pb2ppbp/1p1p1np1/1PpP1q2/2B3P1/PN2PN1P/5P2/2BQR1K1 b - - 0 16,f5e4 b3d2 e4c4 d2c4,1894,ge
MScSl,8/8/5kp1/P2Pp3/1p3p1p/3K3P/6P1/8 b - - 0 55,f6e7 a5a6 e5e4 d3e4 b4b3 e4d3,1899,en ve
5vBRN,2kr4/pp1q2p1/2p1p1Q1/4b3/6B1/6P1/5PKP/7R b - - 4 30,d8e8 h1d1 e5d4 d1d4 d7d4 g6e8,1820,al en fe
4Axm2,1k1r4/pp2Q3/2b1p3/2R1p3/1q6/3B4/4KPPP/8 b - - 0 31,d8d7 e7f8 b8c7 c5c6 c7c6 f8b4,1835,ab en
6ysBo,1kr4r/p1pRpp2/PpQ2p2/8/8/2B3P1/1P3R1P/2q3K1 w - - 1 29,g1g2 h8h2 g2f3 c1h1 f3e3 h1c6,1811,sp
5jeEZ,3r2k1/ppp2rpp/3b1q2/4n3/1P2B3/1QP2N2/P4PPP/RNB1R1K1 w - - 2 16,f3e5 f6f2 g1h1 f2e1,1885,ga gr mt
HvC0Z,r1b2rk1/1p3pp1/pqn1p1n1/2NpP1Pp/3P3P/P4NK1/1P6/R2Q1B1R b - - 2 20,b6b2 c5a4 b2a1 d1a1,1831,ge
APLpo,8/8/2K5/2P5/6k1/7p/8/8 w - - 0 61,c6b6 h3h2 c5c6 h2h1q c6c7 h1a8,1832,en ve
26hSi,r1b2k1r/p1p1qppp/5n2/1Bpp2B1/1b1QP3/2N2P2/PPP3PP/R3K2R w KQ - 2 11,g5f6 c5d4 f6e7 f8e7,1887,fe
7uPJE,1r3r1k/p3qp2/2b1pNpp/2ppP3/n1pP2Q1/P1P2N1P/1P3PP1/R3R1K1 b - - 5 25,b8b2 g4h4 h8g7 f6h5 g6h5 h4e7,1857,ab
CSOOd,5rk1/2pq1p1p/1p1p4/p2P3R/2P1r3/2Q5/PP4PP/6K1 b - - 0 26,f7f5 h5g5 g8f7 g5g7 f7e8 g7d7,1828,en sp
Lq9MB,1q3rk1/3R2pp/ppQ2p2/2p5/P7/1P5P/5PP1/6K1 b - - 3 26,f8d8 c6d5 g8h8 d7d8 b8d8 d5d8,1843,en ga gr mt
LjVbx,r3k1nr/p1Q1bppp/2b2q2/4p3/4P3/8/PPPN1PPP/R1B1KB1R w KQkq - 0 11,f1d3 e7d8 c7c6 f6c6,1835,ge
5ScQH,8/8/p3k1pp/1ppp4/2P2KPP/1P1P4/1P6/8 b - - 1 30,e6f6 c4d5 g6g5 h4g5 h6g5 f4e4,1840,en ve
5e9sN,r1b2rk1/1p2p2p/2p1P3/p7/P2b1q2/1B3PNP/1PP1QP2/3RR1K1 w - - 2 24,e2e4 f4g3 g1h1 g3h3,1863,fe
IsJeI,r4bk1/3n2pp/2n2q2/2p1pNBP/rpNpP3/P2P4/K1P1QP2/3R2R1 b - - 7 27,f6f7 f5h6 g7h6 g5f6 f8g7 g1g7 f7g7 f6g7,1864,ab ga op
0L3JK,7R/8/8/8/5krP/4p2K/8/8 b - - 2 62,e3e2 h8f8 f4e3 h3g4 e2e1q f8e8 e3d2 e8e1,1820,al en sp
HoZTP,4r1k1/n4p1p/p4bp1/1p5Q/1Pq5/P6P/3RNPPB/6K1 w - - 0 26,h5g4 c4c1 e2c1 e8e1,1824,gr mt op
HngGP,1r4k1/5ppp/q2p1b2/3Pp3/b1p1P3/2P1NN1P/Pr2QPP1/R3R1K1 w - - 4 30,e2c4 a4b5 c4c7 b8c8 c7c8 a6c8,1869,ge
IDQ7C,8/8/1rk5/1p4R1/8/1KP5/8/8 b - - 9 58,b5b4 g5g6 c6c7 g6b6 c7b6 b3b4 b6c6 b4c4,1887,en ve
ESnka,7Q/pkp5/2p5/2qp3p/2P1b3/1B3R2/P6P/R6K w - - 1 31,h8h5 c5f2 a1g1 e4f3 h5f3 f2f3,1885,en fe ga
AdBsx,r2q1r2/pp2ppkp/2b3p1/2p3P1/4p2P/1P1P1NN1/P1PQ1PK1/R6R w - - 0 18,f3e5 e4e3 e5c6 d8d5 f2f3 e3d2,1844,ab ga op
CTisx,8/8/Pk6/1Bp1B3/2P3p1/1r6/4K3/8 w - - 4 51,e5h2 b3b2 e2e3 b2h2 e3f4 h2g2,1822,en sp ve
F9eec,r6k/1b5p/p1q1nQpB/1p2P3/8/2n5/PPP3PP/5R1K b - - 3 24,h8g8 f6f7 g8h8 h6g7 e6g7 f7f8 a8f8 f1f8,1836,gr mt op
218Nt,2r2rk1/pb2pp1p/1p1p1np1/2n2P1q/3NP3/2PB3P/P1PB2P1/R3QR1K b - - 0 16,c5e4 d3e2 e4d2 e2h5,1828,ge
FFxhc,8/p4pkp/1p2p1p1/2p1rn2/4Nq2/2P2B1P/PP2QRPK/8 w - - 10 35,g2g3 f5g3 e4g3 e5e2,1855,fe
1xvhE,3k4/4R3/K2Pp3/B4p2/4pP2/P5P1/8/1r5q b - - 1 46,d8c8 d6d7 c8b8 d7d8q,1849,al en mt
3jZIj,r1b1k2r/1p1n1Npp/p3pn2/3p2P1/3q1B2/3B4/P1P2P1P/R2Q1RK1 b kq - 0 13,e8f7 d3g6 h7g6 d1d4,1843,ab
8CeDW,rn2kbnr/ppp2p1p/3p4/6p1/3PPB1q/5K2/PPP3PP/RN1Q1B1R w kq - 0 8,f4g3 h4h5 f3e3 h5d1 f1b5 c7c6,1801,sp
5uqds,2kr1b1r/Q1p2ppp/3q1n2/1p6/8/4B1P1/PPn2PBP/R3K1NR w KQ - 1 14,e1f1 d6d3 g1e2 d3d1 a1d1 d8d1,1834,gr mt op
KnYol,4r1k1/pp5p/1qppr1p1/8/2P1P3/P1NB1RbP/1PQ2RPn/7K b - - 4 23,g3f2 f3f2 h2g4 h3g4,1886,ge
KTVed,7R/1p6/1P1k3p/6p1/1r4P1/4K2P/8/8 b - - 6 42,b4b6 h8h6 d6c5 h6b6 c5b6 h3h4 g5h4 g4g5,1861,en ve
51XDN,r1b1r1k1/p1q3b1/2p2nQ1/1p4B1/3P4/8/PPP2PP1/2KR3R b - - 0 20,c7f7 h1h8 g8h8 g6f7,1826,al fe
JJltp,r3r1k1/1pp2p1p/p2qnnp1/3p4/2PP4/P2BPP2/1P1NQ1PP/R4RK1 w - - 1 17,a1c1 e6f4 e3f4 e8e2,1881,ab
54R7V,r5k1/pp3pp1/3p3p/2pP4/4Q3/1q6/5PPP/4R1K1 b - - 0 24,g8f8 e4h7 f7f5 h7h8 f8f7 h8a8,1883,en sp
77Q9k,4r1k1/3Q1ppp/pp4n1/4r3/1P2N3/P7/2q3PP/4RR1K b - - 2 28,e5e4 d7f7 g8h8 f7e8 e4e8 e1e8 g6f8 f1f8,1880,gr mt
LDzqI,3r2k1/p5p1/5rq1/1P1pRp2/3P3p/1P3Q1P/P5PK/4R3 w - - 0 41,e5d5 g6g3 f3g3 h4g3,1852,en ga
EAzsg,r6r/pp1nkpQ1/2p1p3/4P2q/8/2N4P/PPP2PP1/R4RK1 w - - 0 16,c3e4 a8g8 e4f6 g8g7 f6h5 h8h5,1812,ge
79XVF,3r2k1/5ppp/p7/1p3b2/8/P2pP1P1/5PBP/2Q3K1 w - - 0 24,e3e4 d3d2 c1d1 f5g4 f2f3 g4e6,1806,en ve
8NaeB,7r/p7/5pkp/r1pRp3/2P1n2R/1P2B3/1K6/8 b - - 14 44,g6f5 h4f4 f5e6 f4e4,1896,al en fe
GB5kH,6rk/p6p/5R2/1pQ1p2q/4b2N/1P5P/P4PP1/6K1 b - - 0 32,h5h4 c5e5 h4g5 f6f5 g5g7 e5e4,1884,ab en
1VJuB,Q1B5/8/3kq1p1/3pbp1p/4p3/4P1PP/5PK1/8 b - - 3 43,e6e7 a8a3 d6c6 a3e7,1885,al en sp
4tyCA,r5k1/qp1b2pp/p3p3/2Ppr3/3B4/3Q4/PP4PP/R4RK1 b - - 1 20,e5e4 d3f3 e4d4 f3f7 g8h8 f7f8 a8f8 f1f8,1880,ga gr mt op
JpVEf,n7/P7/2K4p/6p1/6k1/8/8/8 b - - 3 57,h6h5 c6b7 g4h3 b7a8 g5g4 a8b8 g4g3 a7a8q g3g2 a8f3,1892,en ge
BBvqU,8/7p/p2K2k1/1p2R1P1/4N2P/2P1r3/8/1b6 w - - 8 46,e4f6 e3e5 d6e5 a6a5,1826,en ve
HFVnq,2k4r/p1p2p2/2b5/2bNP2r/6p1/6B1/PPP3PP/3R1R1K w - - 0 23,f1f7 h5h2 g3h2 g4g3 f7f8 c5f8,1848,fe op
HMXJB,r3k2r/pp2qppp/2p5/3pn3/6Q1/1B6/PPP2PPP/RN2R1K1 w kq - 0 14,g4g7 e5f3 g2f3 e7e1 g1g2 e8c8,1878,ab ve
8r2Lg,5k2/4R3/4p2P/5pK1/5P2/8/8/4r3 w - - 1 63,h6h7 f8e7 h7h8q e1g1 g5h4 g1h1 h4g3 h1h8,1869,en sp
Ffyy5,5r2/p3p1kp/2p3p1/8/QP2p3/8/P3bqPP/2R1R1K1 w - - 0 22,g1h1 e2f1 e1f1 f2f1 c1f1 f8f1,1878,en gr mt op
8vyxd,6k1/1pr1p3/1R1pP1p1/3P1n1p/P7/1P3B1P/5P2/6K1 w - - 1 36,b6b5 f5d4 b5b4 d4f3,1804,en ga
4I10k,r2q3r/2p1kppp/p1Qp1n2/n1bN4/3P4/P3P1PP/1P3P2/R1B2RK1 b - - 2 15,f6d5 c6d5 c5b6 b2b4 a5c6 d5c6,1861,ge
15WSl,2k3r1/pp1r1p2/2n1bq1p/3N4/P1nPp2P/1QP1B2B/4PP2/1R3K1R b - - 0 22,e6d5 b3b7 c8d8 b7d7,1804,fe mt
3Ji3S,6r1/2p3k1/1p1pPp2/pP1Pb3/P1P1n2N/8/5P2/6RK b - - 3 39,g7f8 e6e7 f8e7 g1g8,1865,al en
MS4Vj,2krr3/p1pb1q1p/1pn3p1/1n1N1p2/2Q5/P4B2/1PP2PPP/2KRR3 b - - 1 19,b5d4 d5b6 a7b6 c4f7 e8e1 d1e1,1818,ab
BdVlO,r5k1/1p4p1/4N3/5Q2/1KP2P2/1P5P/8/q7 w - - 1 36,f5d5 a1e1 b4c5 a8a5 c5d6 a5d5,1816,en sp
5SaNZ,R1r4k/2r3pp/3pQ3/4p3/1P5P/2P1q3/6P1/R6K b - - 3 31,e3c3 e6e8 c8e8 a8e8,1812,en gr mt op
DIIQR,2k3rr/7q/2b1p3/1p1pP1b1/1PpP2N1/2P2NP1/4QB2/R3R1K1 w - - 5 31,g1f1 h7h3 f1g1 h3h1,1880,ga mt
1mfxs,6rk/1p2q1rp/2p2p2/p2p1P2/3PpQ1R/4P3/PP3RPP/6K1 w - - 2 29,h4h6 g7g4 h6h4 g4f4,1879,en ge
M6UBD,k2q2nQ/pp2r3/2p1p3/2N2r1p/2PP1P1P/R2R4/PP6/1K6 w - - 1 30,d3f3 f5c5 f3g3 e7e8,1889,ve
8Y9u2,r3k3/1p1qnpp1/pp3nr1/3PR2p/1P1Q4/P1N5/5PBN/2R3K1 w q - 1 25,c1e1 d7h3 h2g4 g6g4 d4g4 h3g4,1820,fe
2VZhM,8/p1kP2p1/1pP5/1P2p3/4q3/3n2Pp/P1Q2r1P/3R2K1 w - - 1 29,c2f2 e4h1 g1h1 d3f2 h1g1 f2d1,1834,al en ga
IIkLG,4rk2/p1p5/2p2p2/2b1q1p1/3pP1Qr/1P5P/PBP1RPP1/4R1K1 w - - 2 26,g4g3 e5g3 f2g3 d4d3 g1h2 d3e2 g3h4 e8e4,1843,ab
2ilKI,1r4k1/p2q1ppn/2pP3p/2b5/Q2p3B/5N2/PP3PPP/4R1K1 b - - 0 20,d7d6 h4g3 d6d8 g3b8,1871,sp
INqjH,5rk1/pp2q3/2p5/3pN1bQ/3P2p1/4P1P1/PP4PP/4R1K1 w - - 1 27,e5g6 e7e3 e1e3 g5e3 g1h1 f8f1,1899,en gr mt op
42sVL,r2q1rk1/pp1nBpp1/2p1p1p1/8/3Pn3/2P2N2/PP3PPP/R2QR1K1 b - - 0 14,e4c3 e7d8 c3d1 d8e7 f8e8 e7a3 d1f2 g1f2,1874,ge
5dy1y,r1b1k2r/1p1nbppp/pqn1p3/P1ppP3/3P1P2/2N1BN2/1PP3PP/R2QKB1R b KQkq - 0 10,b6b2 c3a4 b2b4 e3d2,1889,ve
0mSSQ,3r1rk1/pR3p2/1b3q1p/6p1/8/1Q2PN1P/P3BPP1/6K1 b - - 2 24,f8e8 b7f7 f6f7 e2c4 d8d1 g1h2 b6c7 g2g3,1859,fe op
Flfbn,1k1r2r1/pb1p3R/1pq1p3/6p1/3R4/P1P2PP1/4Q1P1/6K1 b - - 5 27,g8h8 h7h8 d8h8 e2e5 b8a8 e5h8,1898,al ga
FB9nw,5r2/1p2Q1pk/2p4p/4p3/p3P1P1/P2PB2P/1PP1q1PK/8 b - - 2 31,f8f1 e3h6 h7h6 e7h4 h6g6 h4h5 g6f6 g4g5 f6e6 h5e2,1859,ab al en fe op
AjCqF,2r4k/1p3p1b/p2p4/3P3p/4p3/1B2Q2P/Pq2N3/6RK w - - 0 33,e2d4 c8c3 e3e2 c3h3 h1g2 b2d4 g2h3 d4g1,1875,ab sp
Gmufv,r3k2r/1b1p1ppp/2q1p3/pB2P3/P7/1P1Q1P1P/5P2/3R1RK1 b kq - 0 25,c6f3 d3d7 e8f8 d7d6 f8g8 d6d8 a8d8 d1d8,1867,gr mt op
E39Me,2r1r1k1/1p6/p2Q1p1p/3P2p1/8/2qB1NPb/P4P1P/1R2R1K1 w - - 2 29,d3e4 e8e4 e1e4 c3f3 d6e6 h3e6,1850,ge
LBl27,r1b2rk1/ppq3pp/2pbp3/3p1p2/3Pn3/1NP1B1PP/PPQ1PPB1/R3K2R b KQ - 1 13,d6g3 g2e4 f5e4 f2g3 c7g3 e1d2,1847,ve
4KnRQ,r1b3k1/1pR2p2/p1n1pqpB/7p/3r4/8/PPQ2PPP/1B2R1K1 b - - 5 27,f6d8 c7f7 g8f7 c2g6 f7e7 h6g5 e7d6 g5d8,1850,al op sp
HWa7Z,k2r1r2/pp4Rp/2p3n1/6Q1/1P2P3/2N5/1P1q2PP/R6K w - - 0 22,g5a5 d2d1 a1d1 d8d1 c3d1 f8f1,1858,gr mt op
8jMfb,8/2k3p1/2n4p/P1p3p1/8/7P/2K1BPP1/8 w - - 8 44,a5a6 c6d4 c2d3 d4e2 d3e2 c7b6,1836,en ga
6iaEo,r4rk1/p4pb1/2p3p1/2B1p1Pp/4P1nP/2NR4/PqP1Q3/5RK1 b - - 1 22,f8d8 f1b1 b2b1 c3b1,1879,ge
HaVoK,3rr1k1/5ppp/5n2/1R6/8/4N3/PP1p1PPP/3R2K1 w - - 4 28,e3f1 e8e1 d1d2 d8d2 b5b8 f6e8,1891,en fe ve
FBhy3,1r3rk1/1bbq1ppp/p3pn2/1p6/3B4/1P1BP2Q/P4PPP/RN1R2K1 b - - 1 18,e6e5 d3h7 g8h8 h7f5,1817,ab
2jy6u,r1bq1b1r/ppppk1p1/5n1p/4P1BQ/2np1P2/8/PPP3PP/RN2K2R b KQ - 0 10,d7d6 e5f6 g7f6 g5f6 e7f6 h5h4 f6g6 h4d8,1885,al sp
CdXam,r1b4k/q2n2pp/p1n1B3/1p5Q/3p4/1NN5/PPP3PP/5R1K b - - 0 20,d7f6 h5e8 f6e8 f1f8,1885,gr mt op
6GQ3K,8/5pk1/8/1N1n4/P2P3p/5r2/1PR5/1K6 w - - 0 47,b5c3 f3f1 b1a2 d5b4 a2b3 b4c2,1823,en ga
ME8TI,5rk1/Qp2q1p1/2r1p1np/8/8/2P2p2/PP2NPPP/R2R2K1 w - - 0 23,e2d4 c6a6 a7a6 b7a6,1821,ge
CzkBf,r1b1k1nr/pp3ppp/8/4bqB1/8/8/PPP1QPPP/RN2KB1R w KQkq - 0 10,e2b5 c8d7 b5b7 a8b8,1810,ve
5kxw0,2r3rk/pp3pbp/1q1p1B2/3Pp2p/1PPnN3/P3Q2P/5PP1/2R2RK1 w - - 4 22,e3g5 d4f3 g2f3 g7f6,1890,fe
FrO3W,2r3k1/pp3ppp/5nb1/2n5/r3p3/1N5P/3NQPP1/1K1R2R1 w - - 0 25,e2b5 e4e3 b1b2 c5d3 b5d3 g6d3,1832,ab
Ezgll,7R/p2rqkpp/1p2p3/3rPp2/5P2/1Q4P1/PP5P/2R4K b - - 8 25,h7h6 b3f3 g7g6 h8h7 f7g8 h7e7,1870,en sp
Bc8ht,7k/p5pp/2Q5/4r1q1/1P6/P5Pb/2Pr1P1P/R3R1K1 b - - 0 30,g5f6 c6e8 e5e8 e1e8 f6f8 e8f8,1837,gr mt op
IUGlR,6k1/p3qpbp/2pQp1p1/P3P3/6N1/4P1P1/1P5P/6K1 b - - 1 29,e7g5 d6b8 g7f8 g4f6 g8g7 b8f8 g7f8 f6h7 f8e7 h7g5,1808,al en ga op
8Lkvz,3r1r1k/6bp/q3Qnp1/1NppN3/Pn6/2B5/1P3PPP/R4RK1 w - - 4 20,e5f7 f8f7 e6f7 d8d7 f7d7 f6d7,1815,ge op
GqPES,8/6p1/2k5/1pp2p1p/2P2P1P/1P1K2P1/8/8 w - - 0 37,d3e3 b5c4 b3c4 c6b6 e3d3 b6a5 d3c3 a5a4,1868,en ve
D0v9R,3r3r/pPk2p2/2Nb4/2p5/2Pp4/P2P2qb/3NPRB1/R2Q2K1 w - - 4 25,d2e4 g3h2 g1f1 h2h1,1892,fe mt
CsGou,7k/1pp1b1pp/p5rr/4p2q/1PNnPp2/P2P1P2/1B3PRP/5QRK w - - 5 28,b2d4 h5f3 c4e5 h6h2 h1h2 g6h6,1879,ab al fe mt op
GEOTf,4Q3/3p2k1/2bR1bp1/5p2/5P2/6Pp/PP1K2rP/8 w - - 10 36,d2d3 c6b5 d3e3 g2e2 e3f3 e2e8,1851,en sp
EKVnF,6k1/p4ppp/4rn2/8/1Q6/5N2/1P3PPP/RNBq1K1R w - - 1 18,f3e1 d1e2 f1g1 e2e1 b4e1 e6e1,1825,al ga gr mt
Ed5Y6,8/p1p1qpk1/3p3p/2p1r1p1/P2rP3/1P3P2/2P2QPP/1R2R1K1 b - - 2 25,g7g6 c2c3 d4d3 f2c2 d3f3 g2f3,1829,en ge
ChEsr,8/5Kpp/5p2/p3p3/P7/5P2/1k4PP/8 w - - 0 35,f7g7 f6f5 f3f4 e5e4,1802,en ve
CAYCK,3k4/1pp1n1pQ/p4pr1/3P4/2P5/PqB4P/5PP1/4R1K1 w - - 1 26,e1e7 b3b1 g1h2 g6g2 h2g2 b1h7,1868,ab en
6mGQ2,r1b3k1/p3n1p1/2pp1r1p/1p1q1P2/1P3RQB/P1RB4/6PP/6K1 b - - 1 25,c8f5 d3f5 f6f5 h4e7 f5f4 g4f4,1820,sp
C2Gif,6k1/4qppp/3R4/1p6/1Pr1PQ2/r5P1/7P/5RK1 b - - 0 32,c4e4 d6d8 e7d8 f4f7 g8h8 f7f8 d8f8 f1f8,1821,al en gr mt op
DWgRH,6k1/5qPp/2p5/2pp3N/6Q1/1P2r1P1/P5KP/8 b - - 2 33,e3e1 g4c8 e1e8 c8e8 f7e8 h5f6 g8g7 f6e8,1841,al en ga op
JILUJ,r1bqk2r/pppn2b1/3p3p/3p1ppP/3P1B2/3Q1NP1/PPP1PPB1/R3K2R w KQkq - 0 12,d3f5 d7e5 f4e5 c8f5,1869,ab ge
0KABf,1R6/6p1/7k/5P1r/6K1/8/8/8 b - - 1 55,h5g5 g4f4 g7g6 b8h8 h6g7 f4g5 g7h8 g5g6,1825,al en ve
3ebpc,2B5/5kp1/1P1b3p/4p3/3B4/1p1b2P1/5P1P/4K3 w - - 0 36,d4c3 d6b4 e1d1 b4c3 b6b7 b3b2,1845,en fe
KhoGP,5kr1/pp3qpp/2nb4/4P3/8/2Q5/PP2bPPP/RN3RK1 w - - 0 17,f1e1 d6b4 c3e3 b4e1,1862,sp
3FrIf,3q3k/2p3pp/1p1pP3/p1n5/2P5/2P2Q2/5PPP/6K1 b - - 0 33,d8e7 f3a8 e7d8 a8d8,1812,en gr mt
903Vu,r4rk1/ppp2pp1/2nb3p/3q4/3P1B2/2P2R1P/PP1NQ1P1/R5K1 w - - 1 16,b2b3 c6d4 c3d4 d5d4 e2e3 d4a1,1851,ga
2843v,rnQ2bnr/p1p2kpp/2q2p2/4p3/8/2P2N2/PP1P1PPP/RNB1K2R w KQ - 5 11,b2b3 b8d7 c8a8 c6a8,1825,ge
L2i0Q,8/3k3K/7R/7r/8/8/7P/8 b - - 0 65,h5h6 h7h6 d7e6 h6g6,1818,en ve
Kqvqi,1Q6/3pbk2/1p1P2q1/7p/8/P4P2/1Pr2P2/4R2K b - - 6 31,e7d6 b8e8 f7g7 e1g1,1828,en fe
BcFIf,r3r1k1/1pp1q1p1/1p5p/3p4/4P1N1/P3Q2P/1PP2PP1/4R1K1 b - - 0 23,e7e4 g4f6 g7f6 e3g3 g8f7 e1e4,1881,ab en op
FDj0K,3r4/6p1/4rk1p/1P5P/5P2/p1Q5/5P2/1K6 b - - 2 35,f6f5 c3h3 f5f6 h3h4 f6f7 h4d8,1804,en sp
Hodb5,r4k1r/1R1Bbppp/4p3/4P3/8/4BN2/R1n2PPP/6K1 b - - 0 26,a8a2 b7b8 e7d8 e3c5 f8g8 b8d8,1843,fe gr mt
4dnAS,8/N2k2bp/6p1/1pPp1p2/1P6/6P1/5PPK/8 b - - 2 37,g7c3 c5c6 d7d8 c6c7 d8c7 a7b5 c7c6 b5c3,1856,al en ga
AILog,rnb2rk1/ppp2ppp/3p4/2bN4/2BpPB2/7P/PPP1NqP1/R2Q3K b - - 3 11,b8a6 f4g3 f2e3 d5e3,1867,ge
55kcP,3r1rk1/p4ppp/1p6/1B6/QP2pPqb/P3P2b/4R1PP/R1B3K1 b - - 0 24,h4f2 e2f2 d8d1 b5f1,1864,ve
A50Pr,3r4/1p2kpr1/p2p2b1/2p1p3/2B1PnR1/P2P1Q2/1PP2P2/R6K w - - 4 23,g4f4 d8h8 h1g1 g6e4 g1f1 e4f3,1859,ab
MP0Jc,8/6pp/1nk1p3/p5N1/8/NP2KP1P/1b4P1/8 w - - 1 29,a3c2 b2c1 e3d3 c1g5,1826,en sp
KGqRB,r3r1k1/pp3ppp/8/3qRb2/3n4/3B2Q1/PPP2PPP/R1B3K1 w - - 4 18,e5d5 e8e1 d3f1 d4e2 g1h1 e1f1,1896,al ga gr mt
KKpPG,r5k1/P4pp1/R2p3p/1p1P4/1p2P3/3K1P1P/1r6/3B4 b - - 1 36,b2b1 d3c2 b1d1 c2d1,1814,en ge
Cw8bS,2r2k2/1R6/5N2/3K1P2/8/P7/3n4/6b1 b - - 0 52,c8d8 d5e6 d8e8 f6e8,1822,en ve
0z873,2rq1k2/pp1br1bQ/2n1RpB1/3p2N1/5P2/B1P5/P5PP/6K1 b - - 4 24,f6g5 e6f6 g7f6 h7f7,1865,fe mt op
AOY5K,r3k2r/1p1qbp2/p1np3p/4P1pb/2B1n3/N3BN1P/PP3PP1/R2QR1K1 b kq - 0 15,c6e5 f3e5 d6e5 d1h5,1883,ab
Los3U,5r2/1b2ppk1/p2q2p1/1p1p4/3Pn1Q1/P2B1R2/1P4PP/5R1K w - - 1 29,f3h3 b7c8 g4e2 c8h3,1821,sp
HF8Yf,r5kr/p1R3p1/6Q1/1q1p1p2/8/4PKPP/P4PB1/8 b - - 2 35,h8h7 g6e6 g8h8 c7c8 a8c8 e6c8 b5e8 c8e8,1813,en gr mt
7xHhE,2r2rk1/1p1q1ppp/p1b1p3/3n4/P2b4/BP2PB2/5PPP/2RQ1RK1 w - - 0 20,a3f8 d5e3 f2e3 d4e3 g1h1 e3c1 d1d7 c6d7,1886,ga
D2ObC,2rr2k1/1R1n1ppp/2p1pn2/q7/1bPP1B2/2NQRN1P/P4PP1/6K1 w - - 3 20,a2a4 d7c5 d3c2 c5b7,1802,fe ga ge
Bc7ws,r2r2k1/1P3ppp/p7/4p3/3NPn2/2K5/7P/1R4R1 b - - 0 26,a8b8 d4c6 f4e2 c3c4,1839,en ga ve
DJ8ws,rn2k2r/pp4bp/2p1pnp1/3pq3/8/2NBBQPP/PPP5/2KR1R2 b kq - 3 14,d5d4 e3d4 e5d4 d3g6 h7g6 d1d4,1868,ab
JFh5Z,6k1/2p2R2/1p1p2P1/3Pp3/2P1B3/1P1KP3/1q6/8 w - - 9 43,f7c7 b2b1 d3d2 b1e4,1835,al en sp
4ozj6,1k1r4/pp1BN1Q1/8/5p2/3P3P/3q4/KP4P1/7n b - - 4 27,d8d7 g7e5 b8a8 e5h8 d7d8 h8d8,1898,en gr mt
LrZRp,r1b1kb1r/ppp1pppp/2n2n2/q7/3P4/2N2N2/PPPB1PPP/R2QKB1R b KQkq - 5 6,a5b6 c3a4 b6d4 f3d4,1808,ge
DPIKP,8/8/4k1pp/1p6/pP2K1PP/P7/8/8 w - - 2 40,e4f4 e6d5 g4g5 h6h5,1813,en ve
4HOUo,r4nk1/pp4r1/8/2pq4/5Q2/6RP/PPP3P1/5R1K b - - 5 31,f8e6 f4f7 g8h8 g3g7 e6g7 f7d5,1889,fe
1sDfV,2kr1b1r/Npp2p2/p3pn1p/4q3/1P4p1/P3B3/2P1QPPP/R4RK1 b - - 1 16,c8b8 a7c6 b7c6 e3a7 b8b7 e2e5,1810,ab op
GAxml,2k5/ppp2pp1/6p1/8/8/1B1pn1q1/P1PQ2P1/1R5K w - - 0 33,c2d3 e3g4 h1g1 g3h2 g1f1 h2h1 f1e2 h1b1,1872,en sp
HsaHn,5q1k/Q1R3b1/6pp/8/8/1P1p4/P3rPPP/5RK1 w - - 0 27,a7a6 f8f2 f1f2 e2e1 f2f1 g7d4 g1h1 e1f1,1835,al en gr mt op
9SFwl,2r3k1/pp1q1pbp/6p1/3p4/1QnPp3/2P1B3/PP3PPP/R3R1K1 w - - 3 22,b2b3 a7a5 b4a4 b7b5 b3c4 b5a4,1877,ge
5wyZe,8/pp6/4k3/PP4p1/3K2P1/8/8/8 b - - 0 39,b7b6 a5b6 a7b6 d4e4,1801,en ve
1NHXE,r1b1R3/pp2bpkp/4P1p1/8/2B1p3/1P2P3/Pr3PPP/R5K1 b - - 2 19,b2d2 e8e7 c8e6 c4e6,1828,fe
K5CrK,r3bk2/pp1q2rp/2pp1P1B/4p2Q/3nP3/3P3P/PP6/5R1K b - - 0 28,e8h5 f6g7 f8e7 h6g5 e7e6 f1f6,1821,ab
C0UK4,2r3k1/1p2p3/p2pNrp1/3P2Qp/P1n5/1q3P2/4B1P1/4K2R b K - 1 28,g8h7 h1h5 h7g8 h5h8 g8f7 h8c8,1873,sp
7MUg0,1r3r1k/4R1pp/p1qp4/1pb5/3p1P2/PQ1P2PP/1BP5/4R1K1 b - - 1 25,b8e8 b3f7 f8f7 e7e8 c6e8 e1e8 f7f8 e8f8,1870,al gr mt op
M0Bi4,r3kb1r/pp1n1ppp/4pn2/1q1p4/3P4/2N2N2/PPPB1PPP/R2QK2R b KQkq - 5 12,b5b2 a1b1 b2a3 c3b5 a3a4 b5c7 e8d8 c7a8,1848,ga
96t0b,4rr1k/2p3p1/1p5p/2p1n3/4P2q/1B1PB2P/PPP1Q1PK/4R3 b - - 1 22,f8f6 g2g3 e5f3 e2f3 h4h3 h2h3,1850,ge
JaGVE,8/8/p7/8/8/P7/2k3K1/8 w - - 1 59,g2f3 c2b3 f3e2 b3a3 e2d3 a3b3,1861,en ve
AmfXi,4r1k1/1pp2ppp/p5b1/5q2/2BR3P/2Q3P1/PPP2P2/1K6 w - - 3 24,f2f4 f5c2 c3c2 e8e1 d4d1 e1d1,1884,en fe mt op
DPYMU,r1b1kb1r/p1q2ppp/4p3/3n4/8/3B4/PP3PPP/RNBQR1K1 b kq - 1 11,f8c5 d3b5 c8d7 d1d5,1864,ab fe
MhvLp,8/5pkp/4p1p1/8/5P2/1p4P1/rK1N3P/7R w - - 4 31,b2c1 b3b2 c1b1 a2a1 b1b2 a1h1,1847,en sp
8l3jf,Q7/p4qk1/8/6P1/3P4/2P5/PP1K1r2/7R w - - 1 32,d2c1 f7f4 c1b1 f4f5 b1a1 f2f1 h1f1 f5f1,1853,en gr mt
4LAhn,5r1k/3n1qbp/pp4r1/2p1n2Q/4pB2/PN2P1NP/1PP2PP1/1R1R1K2 w - - 0 32,g3e4 f7c4 h5e2 c4e4,1880,ga
M55Aa,5rk1/4bppp/2q5/Q2pP3/3P4/2P5/Pr1B2PP/R4RK1 w - - 0 20,d2f4 f8a8 a5a8 c6a8,1802,ge
KGbJz,8/p4pkp/4p1p1/1Q6/5P2/1P4P1/P1qrR1KP/8 w - - 3 30,b5e5 f7f6 e5c7 c2c7,1894,en fe ve
4CA9v,3r2k1/5ppp/p4q2/1p6/5n2/P4N2/1PQ2PPP/2R3K1 w - - 2 24,g2g3 f4d3 c1d1 f6f3,1863,ab en
En9ys,r7/pb2k3/1p1p3r/1N3P2/3P1P2/5Np1/PP2B1P1/R5K1 w - - 1 26,a1c1 a8h8 g1f1 b7f3 e2f3 h6h1 f1e2 h1c1,1878,sp
FLKTc,5rk1/p5pp/2p1pb1B/7Q/4P3/2N5/PPP2qPP/6RK w - - 3 20,h6g5 f2g1 h1g1 f6d4 g5e3 d4e3 g1h1 f8f1,1887,al gr mt op
4S1vV,r3kb1r/ppp2ppp/4p3/6N1/2B3n1/2NP1R2/PPQ3PP/R3K1q1 w Qkq - 1 18,f3f1 g1f1 e1f1 g4e3 f1e2 e3c2,1871,al ga op
ICM3K,8/pk6/1p3N2/8/2P5/rPK5/8/8 b - - 2 44,a7a5 c3b2 a3b3 b2b3 b7c6 f6e4 b6b5 c4c5,1876,en ge ve
Ac1EA,r6k/6Rp/5QpB/p2q4/3p4/7P/6PK/1q6 b - - 1 41,b1b8 g7c7 h8g8 f6g7,1865,ab en mt
B1MQe,3k3q/7p/3Q4/3PnpNP/2P1p3/5p2/5PPK/5r2 b - - 0 38,d8e8 d6b8 e8d7 b8h8,1820,en sp
L0Txr,rn3k2/pp3prp/8/b1p5/2pN4/1PP3Pb/P4P1P/RNB1R1K1 b - - 0 15,c5d4 c1a3 a5b4 a3b4 f8g8 e1e8,1850,gr mt
MVp6z,rn1qkb1r/p4ppp/bp2p3/3p4/2pP1B2/4PN2/PP2BPPP/R2Q1RK1 b kq - 1 10,f8e7 f4b8 a8b8 d1a4 b6b5 a4a6,1883,ga
8aGiZ,3r2k1/Q4ppp/1n1q4/2n1p3/2p1P1P1/P1P1BP1P/4B1R1/4K3 w - - 1 33,e1f2 d8a8 a7a8 b6a8,1871,ge
IjEDo,8/8/8/1k3PK1/7p/7P/6n1/8 b - - 0 50,g2e3 f5f6 e3c2 f6f7 c2d4 g5f6,1843,en ve
LUyqp,rn4k1/pp6/2pb1q2/5b2/3Pp3/2P1Q1N1/PPN3PP/R5K1 b - - 4 20,b8d7 a1f1 d6g3 e3g3 f6g6 f1f5 g6g3 h2g3,1807,fe
Kz0RX,r5r1/2p2k2/p2b3p/Npp1p1n1/4Pp2/2BP1P2/PPP1QR2/6qK w - - 0 28,h1g1 g5f3 g1f1 g8g1,1817,ab mt
KiXJE,r4rk1/p3qp2/2p4N/2n4Q/8/7P/PPP1bPP1/R5K1 b - - 0 19,g8g7 h6f5 g7f6 h5h4 f6f5 h4e7,1878,al ga sp
1seQh,q3r1k1/5ppp/2p1P3/1pBp4/3Pn3/1PP1PQ2/6PP/5RK1 b - - 0 19,f7e6 f3f7 g8h8 c5f8 e8f8 f7f8 a8f8 f1f8,1812,en gr mt
JJWUj,r2qk2r/1ppbbpp1/p1n1pn1p/8/8/1QN1PNP1/PP1P1PBP/R1B2RK1 w kq - 2 11,b3b7 c6a5 b7a8 d8a8,1855,ge
H3mx5,8/8/5p2/p1R5/3p1k2/P2P3r/1PP5/3K4 w - - 1 45,c5a5 f4e3 c2c3 e3d3 d1e1 d3e3,1870,en ve
20UiL,rn6/p6Q/2ppk1R1/1p2p2n/3PP3/5P2/PPP1q3/2K5 b - - 4 24,h5f6 h7g8 e6e7 g6g7,1835,en fe mt
HSGVm,r1bqr1k1/pp2bppp/2n2n2/2p5/3pNN2/3P2P1/PPP2PBP/R1BQR1K1 b - - 7 11,c8g4 e4f6 e7f6 e1e8,1879,ab
McgAn,r4k2/ppq1p2r/4Pp2/2P5/2BRN3/8/PP3Q2/5bK1 w - - 0 31,g1f1 h7h1 f1g2 h1h2 g2f3 h2f2,1820,sp
IKJQl,1k6/pp4p1/2p1Qb2/8/8/P2B3P/KPP3P1/6q1 b - - 2 34,g1g2 e6d6 b8a8 d6f8 f6d8 f8d8,1864,en gr mt
16ZYe,8/pp2nkpr/r3pp2/3p3P/2qP4/2B3Q1/1PPK1P2/6RR b - - 5 23,b7b5 g3g6 e7g6 h5g6 f7g8 g6h7 g8h8 g1g7,1824,ga op
Cmz6M,r1bqr3/ppp2pkp/3p4/4n2Q/2BpP3/2P5/PP1N1PPP/R3K1NR w KQ - 2 11,c3d4 c8g4 h5g4 e5g4,1803,ge
58St7,5k2/p2Kq3/1p2P1Q1/8/8/8/2P5/8 w - - 15 54,d7c8 e7e8 g6e8 f8e8 c8b7 a7a5,1814,en ve
3XCUh,4k1r1/1p5n/p1p1p2P/2P1P1P1/1P3Q2/P7/8/6K1 w - - 1 37,g1f2 g8f8 f4f8 h7f8,1857,en fe
KW8qa,6Q1/6b1/7k/p6p/1p6/3B2RP/P4q2/3K4 b - - 28 56,f2g3 g8h7 h6g5 h7g7,1888,al en
Anwcu,6k1/p3B1b1/1pp2n2/6K1/2P3pP/1P2RP2/P1N5/6r1 w - - 0 37,e7f6 g4f3 g5h5 f3f2,1822,ab en
LFnBa,8/8/8/4b3/p2k1pP1/B4K2/8/8 b - - 1 50,e5f6 a3b2 d4d5 b2f6,1872,en sp
Bxs2n,2r2b2/7k/1q1p2p1/3Pp2p/2p1Pp2/2R2P2/2R1Q1PP/7K w - - 0 37,c3c4 b6b1 c2c1 b1c1 c4c1 c8c1 e2d1 c1d1,1883,en gr mt
9DOC3,r1b2r1k/pp6/1np2pp1/4p2q/4PbPB/PBNQ1N1P/1PP3K1/3R4 b - - 2 26,h5h7 h4f6 f8f6 d3d8 h8g7 d8e7 g7h6 e7f6,1822,al ga op
KS9nC,r1bqr1k1/pppnpp1p/6pb/3p2N1/3P1P2/5N2/PPP1BPPP/R2QR1K1 b - - 2 11,h6g7 g5f7 g8f7 f3g5 f7g8 g5e6 d7f6 e6d8,1887,al ge op
LOUbs,8/8/1k6/1p1p2p1/p2P2P1/2P5/PK6/8 w - - 9 68,b2a3 b6a5 a3b2 b5b4 b2c2 a5b5,1855,en ve
JLoVa,5rk1/p5bp/b7/3pp1B1/8/N1P3QP/P3q1P1/4R2K b - - 0 24,e2a2 g5h6 f8f7 e1e5 a2a3 e5e8 a3f8 e8f8,1828,fe op
CWYAX,3rr3/pR1k4/2p4p/2p2pp1/8/2Pq2BQ/P4P1P/6K1 b - - 3 28,d7c8 b7c7 c8b8 c7d7 d3g3 h3g3,1828,ab en
DDWy4,3k2r1/pp6/8/2pNq3/2B1N3/2PP1Q2/PP4pr/R5K1 w - - 0 29,f3f6 e5f6 d5f6 h2h1 g1f2 h1a1,1872,sp
HBdFZ,r5k1/1p4pp/p5p1/3p4/3QR3/P6r/1P2KPN1/3R3q b - - 3 30,h1g2 d4d5 g8h8 d5d8 a8d8 d1d8,1890,en gr mt op
9AxNn,r3kbnr/ppq2ppp/2n1b3/1BPp4/8/2N1B3/PPP2PPP/R2QK1NR w KQkq - 5 8,c3d5 e6d5 d1d5 c7a5 c2c3 a5b5,1878,ga
IBZdk,r3kbnr/3p1ppp/p3p3/q2b4/Np6/1P2QPB1/P5PP/2R1KB1R b Kkq - 0 17,g8f6 g3c7 a5a4 b3a4,1843,ge
KD8Rk,8/1k6/1p5p/p4K2/Pr3R1P/8/5P2/8 b - - 2 50,b7c6 f4b4 a5b4 f5e4 c6c5 e4d3,1806,en ve
BgkDK,2r1k2r/pp1n1ppp/4pn2/q2pNb2/1b1P1B2/2N1PP2/PP1Q2PP/R3KB1R w KQk - 5 11,e5d7 c8c3 d7f6 g7f6 b2c3 b4c3,1877,fe
DLgnn,r3r1k1/pp3ppp/2p2n2/5b2/3qN3/6P1/PPQ2PBP/3RR1K1 b - - 0 16,d4b4 e4f6 g7f6 e1e8 a8e8 c2f5 b4e1 d1e1,1852,ab
KBhtk,r4k2/2p2p1Q/p3p1p1/1pq5/8/6R1/PP1r3P/5R1K b - - 3 35,d2f2 f1f2 c5f2 h7h8 f8e7 h8a8,1810,en sp
ItCGu,r5k1/1p1n1ppp/1qnBp3/3pP3/3P4/2P2Q2/Pp4PP/RN3R1K b - - 1 18,b2a1q f3f7 g8h8 d6f8 d7f8 f7f8 a8f8 f1f8,1883,ga gr mt op
5D5sp,2kr2r1/ppp1bp1p/2n2p2/3b4/Q1p5/3q1NB1/PP1N1PPP/R3R1K1 b - - 5 16,f6f5 e1e3 g8g4 e3d3,1843,ge
HbU7h,8/p7/1p2k3/6p1/P3K3/1P5P/8/8 b - - 0 50,a7a6 b3b4 e6f6 e4d5 a6a5 b4b5,1848,en ve
9R7Hc,3q3r/pp2bRpk/2n1Q2p/3nP3/3p4/N1P5/PP1B2PP/6K1 b - - 0 20,h8f8 e6h6 h7g8 h6g7,1817,fe mt
FQEdk,r1b1k1r1/ppqn1p2/4p2p/2pp2N1/3P2n1/2PBP1P1/PP1N1PP1/2RQK2R w Kq - 1 13,g5f3 g4f2 e1f2 c7g3 f2f1 g3g2,1848,al
8Ci7P,2k1r2r/p1p2ppp/Pp1b1qn1/3p4/1P1P4/2P2PN1/4RP1P/R1BQ2K1 b - - 0 18,f6f3 e2e8 h8e8 d1f3 e8e1 g3f1,1893,ab
JV4za,3k3r/RR6/5pb1/1p4pp/8/5P2/PP1r2PP/6K1 b - - 2 25,d2c2 b7b8 c2c8 b8c8 d8c8 a7a8 c8b7 a8h8,1817,al en sp
Eb5Ft,3r1rk1/pp1RR1pp/2p2q2/8/2P5/8/P1P1QPPP/6K1 w - - 1 24,d7b7 d8d1 e2d1 f6f2 g1h1 f2f1 d1f1 f8f1,1883,al en gr mt op
6yIVO,4B3/1p2p2p/1n1p3k/3P2p1/1P2Pp2/3KbP1P/1B4P1/8 w - - 2 39,g2g4 f4g3 d3e3 b6c4 e3e2 c4b2,1879,en ga op
3NeA3,6k1/p2p2pp/8/R7/8/2r1N3/P3K1bP/8 b - - 5 33,g2c6 e2d2 c3e3 d2e3,1825,en ge
3r8Ts,2kr3r/ppp1bppp/2n1pn2/8/5N2/NP3PP1/PBb1K1BP/R6R b - - 1 13,c2d3 f4d3 e7a3 b2a3 c6d4 e2d2,1819,ve
9PXNi,3rr1k1/ppp2pb1/6p1/5P1n/8/1BP1PK2/PP6/4R2R b - - 0 26,g8h7 b3f7 e8e7 f7g6,1840,fe
5FAeY,4k3/6BR/p1br3p/1p4p1/2p1p1P1/P1P1K3/1P5P/8 b - - 8 35,e8f7 g7e5 f7g8 h7h8,1800,ab en
JjIbc,5R2/2k2P2/2p5/1p3r2/1KP5/8/8/8 b - - 0 56,b5c4 f8a8 f5f7 a8a7 c7d6 a7f7,1820,en sp
EPIaG,r5k1/1b4pp/2p5/p1QP2q1/1p1B4/1P6/1P4PP/5R1K b - - 0 28,g5d5 c5e7 d5d4 e7f7 g8h8 f7f8 a8f8 f1f8,1891,en ga gr mt op
2tkoV,4R3/p4pk1/6p1/1pp3r1/6P1/2P5/P4PQK/2q5 b - - 4 41,c1c3 f2f4 g5g4 g2g4,1816,en ge
BF25T,4r1k1/1p6/5ppQ/7p/P4RqP/8/6P1/6K1 b - - 4 32,e8e1 g1h2 g4d7 h6g6,1871,en ve
74AKs,5rk1/1pp2qp1/p2pp2p/4pN2/PP2P3/1QPP1r1P/3R1bK1/5R2 b - - 1 23,f7g6 g2f3 f2h4 d2g2,1862,fe
7X2a0,r3kb1r/pppNpppp/4q3/3n4/Q2P4/6Pb/PP2PPBP/RNB1K2R b KQkq - 0 9,h3g2 d7f6 e8d8 a4e8,1889,ab mt
C88dJ,r6k/7p/1p1b2pP/1P1PpqB1/8/1Q3PP1/7K/5R2 w - - 0 38,g5e3 a8a3 b3c4 a3e3,1885,en sp
8w3wm,3rr1k1/ppp2pp1/7p/1Q6/2P5/3q1B2/P4PPP/1R3K1R w - - 2 19,f1g1 d3d1 b1d1 d8d1 f3d1 e8e1,1814,gr mt op
3zQEZ,6k1/4p3/4qppN/3p2bp/3P4/1P2P3/1nrN1RQP/7K b - - 1 29,g5h6 g2g6 h6g7 g6c2,1872,ga
7hKLO,r4rk1/pQp1ppbp/1n1q1np1/8/3P2b1/2N1PN2/PP2BPPP/R1B1K2R w KQ - 3 11,e1g1 g4c8 b7a8 b6a8,1883,ge
DhHDo,3k1b1r/1pp1pQpp/p1q2n2/8/4P1b1/2N5/PPP2P1P/R1B2BK1 w - - 0 16,c1g5 g4e6 a1d1 d8c8 f1h3 e6h3,1833,ve
AssK3,r4rk1/1ppbn1pp/p2b1nq1/3p2B1/3N4/2N1P2P/PPPQBPP1/R4RK1 w - - 3 14,g5f6 d7h3 e2g4 g6g4 f2f3 g4g3,1818,fe
9UL9F,r4r1k/p3Nppp/2p5/1pn3BP/q3b1P1/1BQ5/1PP5/1K1RR3 b - - 1 22,c5b3 c3g7 h8g7 h5h6 g7h8 g5f6,1856,al mt op
LFlD7,1rb1kbnr/1p3pp1/p2pp2p/2p5/2P3Pq/1QNnP1NP/PP3PB1/R1B2K1R b k - 3 11,h4f6 c3e4 f6d8 b3d3,1830,ab
1euFI,7k/6p1/7p/1RB5/8/2p5/p6r/R1K5 w - - 0 43,c5e7 h2h1 c1c2 h1a1 b5a5 a1e1,1865,en sp
GCBvG,4r1k1/pb2qpbp/6p1/1p1Q4/2pn4/P1P2NN1/1PB2PPP/R1B3K1 w - - 1 21,d5b7 e7e1 f3e1 e8e1 g3f1 d4e2 g1h1 e1f1,1859,al gr mt op
4fJyL,r2qr1k1/ppp2ppp/5n2/6N1/3n4/2bP2Q1/PP1B1PPP/R3R1K1 w - - 0 19,b2c3 d4e2 e1e2 e8e2,1829,ga
LJCb9,R4bk1/2pq1ppp/2N1pn2/1P1p4/Np6/4P3/3P1PPP/2B2K2 b - - 2 20,f6e8 a8d8 d7d8 c6d8,1828,ge
E9Nw3,r7/7k/1p3q2/4p2p/P1QpP1r1/3P4/5PP1/1R3RK1 w - - 0 28,c4c7 g4g7 b1b6 f6g5,1806,en ve
3Kvu5,r1b2rk1/pp4q1/1npbp2p/8/3P2NP/2PQ2P1/PPB3P1/R4RK1 b - - 0 19,c8d7 g4f6 f8f6 f1f6 g7f6 d3h7 g8f8 a1f1 f6f1 g1f1,1835,fe op
2Ri7N,2kr4/pp1r1pb1/2p4p/2q3p1/2P5/1P5Q/P2B1P1P/2KRR3 b - - 0 25,c8b8 d2f4 g5f4 d1d7 d8d7 h3d7,1813,ab
H1AYF,8/8/8/1p1pRpkq/3P4/2P1Rp2/1P3K2/8 b - - 9 47,g5f4 e5f5 f4f5 e3e5 f5g6 e5h5,1846,al en op sp
LDTNQ,r2r3k/pb1R1pbp/5Np1/1Bp1p3/4P3/8/PPP2PPP/2K3nR w - - 0 17,d7b7 g7h6 f2f4 h6f4 c1b1 d8d1,1804,gr mt
1nN7W,r2q1rk1/p4pp1/2p1b2p/1pn1p3/4P3/P1NP1N2/BPP2KPP/R1BQ4 w - - 3 15,f3e5 d8d4 c1e3 d4e5,1813,ga
Hk650,3rkb1r/Q1p2p1p/2q2p2/4pn2/2P5/3P1NP1/P2BPP1P/R3K2R w KQk - 2 17,e1g1 d8a8 a7a8 c6a8,1828,ge
AWfsZ,8/8/2B5/p3n3/6KP/1k6/8/8 w - - 1 56,g4f5 e5c6 h4h5 c6e7 f5g5 e7g8,1892,en ve
BuU31,2r1k3/5p2/p2pqp1p/3Np1r1/2PnP3/3Q1B1b/PP3PPP/R4RK1 w - - 5 21,f1c1 d4f3 d3f3 h3g2,1891,fe
8rXqI,r2qkb1r/1pp2pp1/p1n5/3pP2p/4n1b1/3B1N1P/PPP2PP1/RNBQ1RK1 b kq - 1 9,c6e5 d3e4 d5e4 d1d8 a8d8 f3e5,1855,ab
IpsgI,8/4rk1p/5p2/p7/PrKR1PP1/8/8/3R4 w - - 12 57,c4c3 e7c7 c3d3 b4d4 d3d4 c7d7 d4c4 d7d1,1854,al en sp
ELptc,r1bQ1nk1/1p3ppp/8/2p5/2q2B2/8/PP3PPP/4R1K1 b - - 2 22,b7b6 d8f8 g8f8 f4d6 f8g8 e1e8,1859,al gr mt op
AJZcX,r2qr1k1/pp3ppp/2n2b2/3p4/3P2b1/4B1P1/PP2NPBP/R2QR1K1 w - - 5 14,d1b3 g4e2 e1e2 c6d4 e3d4 e8e2,1897,al ga
KFSAH,r2q1rk1/pp1nbpp1/2p1bn1p/3p4/3P1P1B/2NBP3/PP2N1PP/2RQK2R b K - 0 12,f6h7 h4e7 d8e7 f4f5 e6f5 d3f5,1879,ge
JBpiG,8/6p1/7p/P7/1K1k4/5PP1/7n/8 b - - 0 50,h2f3 a5a6 f3e5 b4b5,1885,en ve
EqiLU,6k1/pp5p/6p1/5p2/3p3q/1PrBrP1P/P6R/R4Q1K w - - 5 30,a1d1 c3d3 d1d3 e3e1,1811,fe op
B0N3X,2kr4/1p1b2pp/pB3pq1/4n3/2Pp1Q2/5B2/P1P2PPP/4R1K1 w - - 2 24,e1e5 f6e5 f4e5 g6b6,1890,ab
AI0k8,4k2Q/1bq2p2/p2p4/2pPrR2/8/7P/P2P2P1/6K1 b - - 4 28,e8e7 f5f7 e7f7 h8h7 f7e8 h7c7,1885,al en op sp
HjtVO,7r/pp2bk2/6b1/4Bpp1/5n2/2P2Q2/PP2RPP1/3q1NK1 w - - 6 38,e5f4 d1f1 g1f1 h8h1,1853,al gr mt op
KnUg7,3Q4/1p3pkp/p1r3p1/5P2/6qP/1P6/P4R1K/8 b - - 0 35,c6c3 f5f6 g7h6 d8d2 h6h5 d2c3,1884,en ga
GKabs,8/5b1B/p1p1p3/1pP3kp/1P1P2p1/4K1P1/1P5P/8 w - - 4 48,e3e4 g5h6 e4e5 h6h7,1884,en ge
2Fdgw,2br4/1p3kp1/p1p1pp2/2N4p/3n3P/3R4/PP3P1K/3R4 b - - 1 38,d4f3 h2g3 d8d3 d1d3 f3e5 d3d8,1866,en ve
6eW3E,2kr4/p2nn3/1pp2p1q/4p3/1PB1P3/P2N2Nr/2P3Q1/R4RK1 w - - 1 25,c4e6 h6e3 f1f2 h3g3 g2g3 e3g3,1874,fe
CjfK2,8/5r1p/1p4pk/2bPQ3/4P3/6NP/5qP1/R6K w - - 1 31,a1f1 f2g3 e5g3 f7f1 h1h2 c5g1,1855,ab en
LE54O,6k1/2p2p1p/8/PPP2p2/4bP2/4R1P1/1r5r/R4BK1 w - - 0 32,e3e2 b2e2 f1e2 h2h1 g1f2 h1a1,1840,en sp
DOgDn,4r1k1/5pp1/p6p/3p4/1P1P4/P2P1Q2/2q1rPPP/R2R2K1 w - - 10 29,a1c1 c2d1 c1d1 e2e1 d1e1 e8e1,1849,en gr mt op
FATuN,3r2k1/p3qpp1/1ppRbn1p/4Q3/1P2P2P/6P1/PB3PB1/5RK1 b - - 0 27,e7d6 e5d6 d8d6 e4e5 d6d2 b2c1 d2a2 e5f6,1860,ga
A9kW4,4rrk1/5pbp/p4np1/1pQ5/8/1BNqPR2/PP4PP/2R3K1 b - - 2 20,f6g4 c1d1 d3e3 f3e3,1899,ge
69uJ4,8/KP6/6p1/2p5/p1Pk1b1P/3p3P/P7/4B3 w - - 1 40,b7b8q f4b8 a7b8 d4c4 b8c7 c4d4,1848,en ve
ArgZf,r3r2k/R4Q1p/6p1/3P4/3Pn3/7q/1P6/5RK1 b - - 5 31,h3f1 g1f1 e8f8 a7a8,1822,en fe
DUs4L,1kr5/ppq5/3b4/2nQp3/3pN3/P6P/1PP2PP1/2KRR3 w - - 8 27,e4d6 c5d3 c1b1 c7c2 b1a1 c2b2,1863,ab fe mt
54fly,2r2r2/3p1pkp/p3p1p1/3bP2P/1qPp4/1P1B2Q1/P4PP1/2KR3R w - - 1 23,d1d2 b4c3 d2c2 c3a1 c1d2 a1h1,1800,sp
K1ywc,5rk1/2R3pp/5p2/1p2pP2/3p4/P2q3P/1P4Q1/6K1 b - - 1 31,f8f7 c7c8 f7f8 g2d5 g8h8 c8f8,1868,al en gr mt
EuWRy,4r2k/ppp4p/8/3Pqp2/5rpQ/8/P2RB1PP/4R1K1 w - - 8 28,e1f1 e5e3 g1h1 f4f1 e2f1 e3d2,1899,al ga
LzZL9,r1b2rk1/pp1p1pbp/2n1pnp1/1N6/1qPP1N2/6P1/P2B1PBP/R2QK2R b KQ - 3 12,b4c4 g2f1 c4b5 f1b5,1847,ge
0rSHx,8/3b1p2/3k1Ppp/2pPp3/2P1K1P1/3B3P/8/8 b - - 0 42,h6h5 g4h5 g6h5 h3h4,1802,en ve
7S0yc,r3r1k1/p1p2ppp/8/8/4qQ2/6P1/PP2bP1P/R1B1R1K1 w - - 0 20,f4c7 e4h1 g1h1 e2f3 h1g1 e8e1,1801,ab al mt op
C2e8a,2r1r1k1/1q4p1/4p1P1/p4nPQ/2pPp3/2P1P3/P5R1/5R1K b - - 4 33,g8f8 f1f5 e6f5 h5h8 f8e7 h8g7 e7d6 g7b7,1815,al op sp
L73lY,4Rbk1/2p2ppp/p1p3b1/3pN3/3P4/2P4P/PP1BqPP1/4R1K1 b - - 4 23,e2d2 e8f8 g8f8 e5d7 f8g8 e1e8,1823,al en gr mt op
0FBj5,2b4N/1p1k2pp/2n1pn2/2qp4/8/5P1N/4Q1PP/4KB1R w K - 4 23,h3f4 c5c1 e1f2 c1f4,1819,ga
CMeRo,4k2r/pp1bbpp1/4p1n1/3pP2p/1P1N4/2BP3Q/q3NPPP/2R3K1 b k - 0 19,a2a3 c1a1 g6f4 a1a3,1864,ge
2tTwa,8/8/7R/p6p/2k2p1P/6n1/PP3K2/8 w - - 0 42,h6f6 g3e4 f2f3 e4f6 f3f4 c4d3,1893,en ga ve
BH5uU,r3k2r/ppp2ppp/5n2/q3p3/1b1n2b1/P1NP1N2/1PPB1PPP/R2QKB1R w KQkq - 3 10,a3b4 a5a1 d1a1 d4c2 e1d1 c2a1,1886,al fe ga op
BLjRB,rnb1kr2/1p1n1p2/1q2P2p/1p1p1P1Q/P2P4/2p3B1/2P3PP/2K1R2R b q - 0 20,a8a4 e6f7 e8d8 e1e8 f8e8 f7e8q,1835,ab mt
2qZJL,r2q1k2/p2bn2Q/2n1p2p/3pP3/2p2r1P/P1P2P2/8/RN2KBR1 b Q - 3 22,f4f7 h7h8 e7g8 g1g8 f8e7 g8d8 a8d8 h8h6,1898,sp
IYtMp,r1bqk1nr/ppp1ppbp/2n3p1/1N6/3p4/4B3/PPPQ1PPP/2KR1BNR b kq - 3 9,d4e3 d2d8 c6d8 b5c7 e8f8 d1d8,1806,al ga gr mt
8nHHk,rn1qk2r/pBp3pp/3bbn2/4N3/5R2/8/PPPPQ1PP/R1B3K1 b kq - 2 12,b8d7 e5c6 e8f7 c6d8,1837,fe ge
BCoxq,8/8/4k3/4p3/2P3pr/1P5P/3K4/7R w - - 0 32,d2e3 h4h3 h1h3 g4h3 e3f2 e5e4,1894,en ve
ADdxo,1k3r1r/pb3P2/4Q1P1/2p2p1q/2Pp1P1P/P2P1NK1/5R2/4R3 w - - 1 35,g6g7 h5g4 g3h2 h8h4 f3h4 g4h4 h2g1 h4h1,1838,ab al ga mt
0HY0n,5rkr/4Qppp/pq6/3Rp3/8/8/P5PP/5R1K b - - 0 28,b6e6 e7e6 f7e6 f1f8 g8f8 d5d8 f8f7 d8h8,1873,al en sp
EooGd,rnb1kb1Q/ppp1ppp1/8/6q1/8/2N5/PPP2P2/1K1R1B2 b q - 0 13,g5h6 h8f8 e8f8 d1d8,1843,al gr mt op
HndRV,r3kbr1/ppp1qp2/3p1n1p/3PpQ2/4Pp2/2NB3P/PPP2PP1/2KR3R w q - 7 14,h1g1 g8g5 d3b5 e8d8 f5g5 h6g5,1821,ge ve
16VXt,2r1k2r/p1q2ppp/1b2bn2/5P2/8/3Q2P1/PP1PP1BP/R1B1K1NR w KQk - 3 15,e2e3 c7c1 a1c1 c8c1 e1e2 e6c4,1893,fe
9sTy9,rn1q1rk1/ppp3pp/8/3p1b2/4n3/4PN1P/PPPNBPPb/R2QK2R w KQ - 0 11,f3h2 e4f2 e1f2 f5c2,1828,ab
8I25H,3R4/8/6pk/p1R4p/P3p3/4P3/2PK2PP/r4r2 w - - 11 32,c5a5 f1d1 d2c3 d1d8,1822,en sp
IdtTM,r6r/ppp3pp/1k6/3Bn2Q/4P1b1/8/Pp1qNPPP/1R3K1R w - - 6 20,h5e5 g4e2 f1g1 d2c1 b1c1 b2c1q,1833,gr mt
2UPDI,2r2rk1/p4p2/1p2p1p1/3p1qPP/3P4/P2PQB2/2PK4/6R1 b - - 0 28,c8c7 f3g4 f5g4 g1g4,1872,en ge
IDubA,8/6p1/5pPp/pKp1kP1P/4P3/P7/8/8 w - - 3 41,b5a5 e5e4 a5b5 e4d4 a3a4 c5c4,1896,en ve
4sHam,3r1rk1/2pb1p2/5K1p/3BP1p1/1P2Q3/P4P1q/1B6/R7 b - - 2 34,f8e8 e4g6 g8h8 g6g7,1858,fe mt
I8vBS,6k1/6p1/7p/8/1p2QpqN/6P1/1P4K1/8 w - - 6 50,e4b4 f4f3 g2f2 g4b4,1880,ab en
0qq5d,5N2/pp6/2p3k1/B1P1Kp2/2P4r/PP2p3/8/8 b - - 1 41,g6g5 a5d8 g5h5 d8h4 h5h4 f8g6 h4g4 g6f4,1803,en sp ve
1hgBl,2r2bk1/pb4pp/2np4/2pN4/2P1q3/P3B3/2N2QPP/5RK1 b - - 5 24,c6e5 f2f8 c8f8 d5e7 g8h8 f1f8,1810,al gr mt op
3uZG9,r7/p2q1k1r/b7/1p3pQ1/3N1Ppn/4B3/PP3RPP/R5K1 w - - 7 26,a1d1 a8g8 g5g8 f7g8,1842,ge
9gjwX,6k1/1p2qpbp/1BnRp1p1/1B6/1P2P3/5PP1/r1P2Q1P/6K1 w - - 1 25,b6c5 e7d6 c5d6 g7d4,1810,fe op
6wjVn,rnQ2b1r/p1p3pp/2q1p1k1/4P1N1/8/8/PP1B1PPP/R3K2R w KQ - 5 17,a1c1 c6c1 d2c1 f8b4 e1e2 h8c8,1827,ab op
C8YNh,8/8/1r6/5pPk/1pp2P1P/4K3/8/1R6 b - - 0 47,h5h4 e3f3 h4h5 b1h1 h5g6 h1h6 g6f7 h6b6,1875,en sp
4IlQM,3r2k1/p3bppp/8/4P3/1Pp1Q3/2P3B1/3q2PP/2R4K w - - 2 25,g3f4 d2c1 f4c1 d8d1 e4e1 d1e1,1881,en ga gr mt op
AXDre,r2qk2r/p1p1pp1p/3pbnpQ/1p6/4P3/3P4/PPP1NPPP/R3K1NR w KQkq - 0 12,h6g7 h8g8 g7h6 g6g5 h2h4 g8g6 h6g5 g6g5,1872,ge
2e522,4rrk1/pp1q1pp1/7p/3p1P2/2p2Q2/1B1PB3/PPP3P1/5RK1 w - - 0 23,d3c4 e8e4 f4f3 f8e8,1874,ve
FbBYI,8/8/4k1p1/2p5/p3PnR1/PpP5/1P3r2/2KR4 w - - 4 47,d1d2 f2f1 d2d1 f4d3 c1d2 f1d1,1835,en fe
FMBsZ,r3kbnr/pRp2ppp/8/1B1pn3/6b1/4PN2/q1PN1PPP/3Q1RK1 b kq - 1 12,c7c6 f3e5 c6b5 d1g4,1821,ab
B97kY,r3k2r/p4p2/2p1p3/3p2p1/N2P1q2/3Q1Pp1/PPP3P1/R2R1K2 w kq - 0 20,d3d2 f4d2 d1d2 h8h1 f1e2 h1a1,1864,sp
LmUi2,3r2rk/p1R2Qbp/4P2p/5p2/8/5N2/PP1pqPPP/3R2K1 w - - 2 26,d1d2 e2d1 d2d1 d8d1 f3e1 d1e1,1896,gr mt op
ASrT4,2r3k1/Q5p1/2r4p/3b1p2/1qpP4/2R1P3/4B1PP/2R3K1 b - - 0 30,c8e8 a7d7 c6e6 d7d5,1807,ga
5vhWF,2r5/p2q2kp/Qp1Bp1p1/3bPrNn/4pP1P/P3P3/1P4R1/6RK w - - 11 32,g5h3 d5c4 a6c8 d7c8,1806,ge
85l5w,r1q2rk1/p1p3pp/1bQ1pp2/2n1N1B1/8/2P5/PPP2PPP/3R1RK1 w - - 0 15,e5d7 c5d7 d1d7 f6g5 c6e6 g8h8 e6e7 f8g8,1880,ve
LPZhX,6k1/ppp1q1p1/8/8/2P3P1/1P3Q1P/P4RK1/4r3 w - - 11 39,g2g3 e1e3 g3g2 e3f3,1871,en fe
9Kr3D,2r1k2r/ppq2ppp/4p3/3P4/N2n4/1B3Pn1/PP1B1RPb/R2Q3K w k - 2 21,h1h2 g3f1 h2g1 c7h2 g1f1 h2h1,1894,ab mt op
I48lw,5r2/p1p2pk1/1p1q3p/4pQP1/2P5/7R/PP4KP/8 b - - 0 35,h6g5 f5h7 g7f6 h3h6 f6e7 h6d6,1875,en sp
JNSVS,6k1/6pp/2p2p2/3p4/1BqPnP2/2P4Q/r5PP/3R2K1 b - - 4 26,c4e2 h3e6 g8h8 e6c8,1834,en gr mt
B47bU,5rk1/1R4p1/2n1pq2/8/PpQ4p/7P/1P3PP1/5NK1 w - - 1 35,f2f3 c6a5 c4b4 a5b7,1823,en ga
6lCwm,r2q1r2/4nkbQ/1p1pp1p1/2p3P1/3P4/pPPB1N2/P4PP1/1K1R3R w - - 2 22,f3h4 f8h8 d3g6 f7f8 h7h8 g7h8,1835,ge
06dhQ,3rk2r/ppp1q1b1/4n2n/6p1/2Q4p/7P/PP2BPPB/RN2K2R b KQk - 1 18,g7b2 c4b5 e8f7 b5b2 e6d4 b1c3,1886,ga ve
B77wg,rn1qkb1r/5ppp/4b3/3N3Q/pp6/P3P3/1PP3PP/3R1RK1 b kq - 0 18,e6d5 d1d5 d8e7 d5e5,1802,fe
Lv3PC,r5k1/ppp4R/6P1/7p/6bP/1P1B4/K1P4q/8 b - - 6 38,h2h4 d3c4 g8f8 g6g7 f8e7 g7g8q,1802,ab al en
8y53l,8/2R4p/k7/4Bb2/1pN5/1P3P1P/1K2n1P1/6r1 w - - 0 39,g2g4 g1b1 b2a2 e2c1,1934,en mt
H5Zbd,5rk1/2q2p1p/5Rp1/3Qp3/1p2P2P/1P6/5PP1/2rR2K1 w - - 1 29,h4h5 f8d8 d5d8 c7d8 d1c1 d8f6,1962,en fe
BlPHA,8/7p/p1p3p1/k7/4K1P1/8/5P2/8 b - - 0 42,a5b4 f2f4 b4c5 e4e5 c5b6 f4f5 b6c7 e5e6,1994,en ve
4nMDS,2Q5/p4pBp/1p1rk1p1/3bpq2/8/8/P5PP/2R4K b - - 3 29,d6d7 c8e8 d7e7 c1c6 d5c6 e8c6,1934,en mt op
4T2Bi,5r1k/1pp2p1p/1p4p1/4p1Q1/4P3/P1P4q/BP3PnN/7K b - - 1 30,g2f4 g5e5 f7f6 e5f4,1925,en ga
6bbfH,8/7k/1r2QK1p/p2p2p1/3N2P1/4PR2/P6P/1q6 w - - 1 36,d4c6 b6c6 e6c6 b1g6 f6e7 g6c6,1990,en fe op sp
5TPw0,2kr1b1r/1p3Rpp/p3p3/3pq3/6Q1/2N4P/PPP3P1/2KR4 b - - 1 20,d8d7 f7d7 c8d7 d1d5 e5d5 c3d5,1903,al fe
D538M,4r3/P6R/2p5/2Ppk1p1/1P5p/2P1K2P/6P1/8 w - - 3 39,h7g7 e5f6 e3d4 f6g7 b4b5 c6b5 d4d5 e8a8 c5c6 a8a7,1999,ab en
DQ5Xf,r5k1/p3ppbp/1p2n1p1/2p1P3/2Pn1P2/1Pr1B2P/P4NP1/3BRRK1 b - - 3 20,d4c2 e3d2 c2e1 d2c3 e1g2 g1g2,1986,ge
1XpoJ,3r1k2/8/2b5/R3p3/1p2P3/3Bb3/PPP2r2/1K2R3 w - - 0 36,e1e3 f2f1 d3f1 d8d1,1915,en gr mt op
BC44A,5k2/R6K/7P/8/p7/8/r7/8 b - - 0 58,f8e8 h7g8 a2g2 a7g7,1976,en ve
75eVk,8/r5pk/4p2p/1R1pBb1P/p2P1N2/6K1/5P2/8 w - - 0 37,f4e2 f5d3 b5b4 d3e2,1926,en ga
4MYqL,8/8/1Q5p/1p2p1qk/4Kp2/8/P4N2/8 w - - 5 43,b6b5 g5g2 e4f5 g2g6 f5e5 g6g5 e5e4 g5b5,1934,en ga sp
6wWBh,r3r1k1/pp1b1R1p/1np2Qp1/8/P1P4P/1N1pq3/4P1B1/R6K b - - 2 25,e3e5 f7f8 e8f8 f6e5,1905,al
5XTSV,2rq1rk1/1p3ppp/p1nb1n2/2p2N2/4P3/P2P1Q1P/BPP3P1/R4RK1 b - - 0 17,g7g6 f5d6 d8d6 f3f6 d6f6 f1f6,1939,ab
M4u6a,r4r1k/2qbn1bp/p2p1n2/1ppPp3/P1P1Pp2/2NB1P2/1PQ1N2P/1K2B1RR w - - 0 19,c4b5 c5c4 d3c4 c7c4,1945,ge
KgZO4,3b2k1/p5pp/3P3q/2pQp1r1/PpP2p2/1P3P2/4KRPr/2BR4 b - - 2 33,g8h8 d5f7 h6e6 f7e6,1957,gr
IlvDK,8/4k3/1R4P1/8/p7/1p6/5PK1/r7 w - - 1 46,b6b7 e7f8 f2f4 a1a2 g2f3 b3b2 f3e4 a4a3 e4f5 a2a1,1970,en ve
9NRC5,r2qk2r/p1pb3p/1p2pn2/3pb3/1Q6/2NBP3/PPP2PP1/2KR2NR b kq - 1 14,a7a5 d3g6 h7g6 h1h8 e8f7 h8d8 a5b4 d8a8,1903,sp
DNiAy,8/4kppp/4p3/R3P3/N2pbPP1/bP5P/P1rBK3/8 w - - 1 33,a4b6 c2d2 e2d2 a3b4,1935,al en op
9cjzp,4k2r/pp1rppb1/2p2n2/qNn1Q2p/P1P5/1P6/1BKP1PPP/3RR3 b k - 4 17,c5e6 b5d6 d7d6 e5a5,1930,ab
6SLhe,1q6/4Qpkn/3pb3/2p3p1/1p2P3/2PP2PP/rP2BRNK/8 w - - 0 31,e2h5 a2a7 e7a7 b8a7,1907,ge
MfZAg,r5k1/pp1R2pp/3Q4/8/4p3/7P/Pq3PP1/6K1 b - - 1 28,e4e3 d6d5 g8h8 d7d8 a8d8 d5d8,1939,en gr mt
5AC2t,1rb2rk1/3ppp2/2p4R/p3q1P1/4P3/1B1Q4/PbP2PP1/1K1R4 b - - 0 20,b2a3 h6g6 e5g7 g6g7,1928,fe
H6FFJ,1k6/p1p5/1p2pp1p/8/5PP1/7P/PP3K2/8 b - - 0 30,b8b7 h3h4 b7c6 g4g5 h6g5 h4h5,1946,en ve
IlILi,5r1k/Rp2b1p1/2p4p/2P1p3/1PQp4/3P2P1/3B1KBq/4R3 w - - 3 32,f2e2 h2h5 g3g4 h5g4 g2f3 g4f3,1965,ga mt
0FhBG,r2q2k1/p1p2rp1/1pP5/3pQ3/5pb1/1B6/PP4PP/2K1R2R b - - 3 21,f7f5 e5e6 g8f8 h2h3 f5f6 e6g4,1985,sp
GCSZw,8/1p1q1p1p/2rbk1p1/P1BRp3/1Q2K3/5P2/6PP/8 w - - 0 41,c5d6 f7f5 e4e3 e6d5,1954,al en
LUPbH,2kr4/1pp2p1p/p3r1p1/P1P1b3/8/1P2B3/5PPP/3RR1K1 b - - 2 24,f7f5 d1d8 c8d8 e3f4 e5f4 e1e6,1981,ab en
5E0NB,5rk1/r4ppp/4p2q/2pb2R1/p6P/P1PB4/1P2Q3/1K3R2 b - - 5 26,f8b8 g5h5 h6h5 e2h5,1942,ge
Mocqo,r1b1rk2/p2pNppp/1p6/8/1B6/3PQ3/qPP1KP2/8 b - - 2 22,c8b7 e7c8 d7d6 b4d6 e8e7 e3e7 f8g8 e7d8,1922,ab ga gr mt
F5P5l,r7/pb2b1pQ/1pp1pk1p/6qB/2P3P1/1P6/P4P2/3R2K1 b - - 4 29,c6c5 f2f4 g5f4 d1f1 f4f1 g1f1,1974,fe
6kwJw,4r1k1/p3qpb1/3p2p1/8/4P3/4PQ2/4N1P1/5RK1 b - - 1 25,e7e4 f3f7 g8h7 f1f3,1968,en ve
JjXxv,5rk1/1b2Qppp/p7/1p3P2/6N1/P1q4P/2P5/2KR4 b - - 1 26,b7f3 g4h6 g7h6 d1g1 c3g7 g1g7,1976,en op
3UK2k,8/1p6/1bp2Q2/8/3P1k2/8/5PK1/q7 b - - 2 41,f4e4 f6f3 e4d4 f3f6 d4c4 f6a1,1974,en sp
8tmzT,8/Qp3pk1/7p/3p4/3P2q1/P1P1r3/1P3RPK/8 w - - 0 36,a7b7 g4g3 h2g1 e3e1 f2f1 g3e3 g1h2 e1f1,1986,al en ga
AdZzm,rn1q1rk1/p2p1ppp/2b1pb2/2p5/2P2B2/2PB1N2/P3QPPP/1R1R2K1 b - - 3 13,c6a4 e2e4 g7g6 e4a8,1981,ge
FvafA,1r3kr1/5p1p/p1Q5/2PP4/3P4/6P1/P6P/qN2R1K1 b - - 0 24,b8b1 c6h6 g8g7 h6d6 f8g8 d6d8,1925,en gr mt
B8mPH,6k1/6p1/1pN2p2/2nP2q1/p3r3/5Q2/PP5R/5K1R w - - 0 37,h2h5 g5c1 f1f2 c1d2 f2g3 e4e3,1993,fe
1v1dW,1r4k1/Q4ppp/3qp3/3P4/8/2n2N2/P3BPPP/3R2K1 w - - 1 26,d5e6 c3e2 g1f1 d6d1 f3e1 b8f8,1976,ve
3svkx,rnb1k2r/p3qpb1/1p2p1pp/1B1pP3/8/2N2N2/PP2QPPP/2R1R1K1 b kq - 1 14,c8d7 c3d5 e6d5 c1c8,1920,fe op
Fy33l,6k1/5pp1/1Q4p1/8/6P1/1P2PP1P/P3RK2/2rq4 w - - 1 33,b6b8 g8h7 b8h2 d1e2 f2e2 c1c2 e2d3 c2h2,1977,al en op sp ve
IECfq,1r1k3r/5pQp/p2p1pp1/3P4/8/qp3P2/P1P3PP/1K1RR3 w - - 2 22,g7h8 d8d7 a2b3 b8h8,1994,ab en
DfT8Z,r4rk1/p4p1p/2p1p1p1/q2pP2n/8/5N1Q/PPP2PPP/R3R1K1 b - - 3 18,a5d8 g2g4 h5f4 h3h6 f7f6 h6f4,1911,ge
IEcpK,5rk1/pp4p1/2p1p2p/2b4Q/4P3/1BP1P3/PP1q2PP/4R1K1 w - - 2 24,e1d1 d2f2 g1h1 f2f1 d1f1 f8f1,1950,en gr mt op
LiQi0,6nk/8/p2q1pQp/1p4n1/1P1pp3/P6P/1B4P1/1B5K b - - 3 39,d4d3 b1a2 d6d8 a2g8 d3d2 b2f6 d8f6 g6f6,1974,en ga
IaUYe,1Nk5/5p1p/P3rn2/3p4/6p1/3P4/2Pq2KQ/4RR2 w - - 1 37,g2h1 d2e1 f1e1 e6e1 h1g2 e1e2 g2g1 e2h2,1948,sp
6ILB3,r5k1/ppp2pp1/6p1/6Q1/8/P1BP4/1Pr2qR1/1K5R b - - 1 25,f2g2 h1h8 g8h8 g5h6 h8g8 h6g7,1956,al en fe mt op
JGsYz,3r1rk1/pp3p1p/4q1p1/3p1N2/2pPn1Q1/2P2R1P/PP4P1/R5K1 b - - 1 20,e4d2 f5h6 g8g7 f3f7 e6f7 h6f7,1901,ab
ExU0d,3r2rk/p2b2q1/np1N1p1p/2pPpP1Q/2P1P2P/P4R2/1P4P1/2R2BK1 w - - 1 27,d6b5 d7e8 f3g3 e8h5,1960,ge
0kRIT,3r2k1/1p3p2/5p1B/5Q2/3r4/8/Pq3PPP/R1R3K1 w - - 1 27,f5f6 b2c1 a1c1 d4d1 c1d1 d8d1,1922,gr mt op
95DZt,8/1rp1bkp1/5n1p/1BBrp3/8/8/PP4PP/2R2RK1 w - - 0 25,b5c4 e7c5 g1h1 f7e6,1958,ve
6PFXd,7k/R7/3r3p/1p2p2B/1bP1Pp1n/5P1b/1B2R1rN/2K5 b - - 3 38,g2e2 b2e5 h8g8 a7a8 d6d8 a8d8,1981,ga
5Qjqg,8/8/p7/P1B1k1p1/1P2p2p/4N3/7r/5K2 b - - 3 54,e5f4 c5d6 f4e3 d6h2 e3d4 b4b5,1935,en sp
4ydYk,6k1/pp4pp/8/4p2q/2N1P1n1/3P4/PP4P1/R1BQ2K1 w - - 0 23,c4e5 h5h2 g1f1 h2h1 f1e2 h1g2 e2e1 g2f2,1901,al en ga mt
925lm,r4rk1/4bppp/p1p2n2/1pp1P3/8/1B1q4/PB3PPP/2R1QRK1 b - - 0 17,f6d5 b3c2 d3c4 c2h7 g8h7 c1c4,1955,ab
BTYDG,r3k2r/p3bpp1/2p1pn1p/3p4/N2q1B2/1P3Q1P/P1P2PP1/R3R1K1 b kq - 0 14,e8g8 c2c3 d4e4 e1e4,1936,ge
Hz01K,4r1k1/6B1/p1n3Q1/1p6/3p4/5q2/PPP5/3K2R1 w - - 0 33,d1d2 e8e2 d2c1 f3e3 c1b1 e2e1 g1e1 e3e1,1963,en gr mt
0vIGn,r3kbnr/1ppb1ppp/p1n1p3/qB6/8/P1NP1N2/1PP2PPP/R1BQK2R w KQkq - 0 8,b2b4 f8b4 a3b4 a5a1,1996,fe
MUfZv,r1k1r3/1p2bRQp/pq6/4P3/2p5/2P5/PP2p1PP/4R2K b - - 1 23,b6g6 f7e7 g6g7 e7g7 e8d8 h1g1,1911,ve
JrYyZ,1r3rk1/pQp2ppp/4p1n1/4P3/2B1P2q/4P3/PP4PP/3R1RK1 w - - 1 18,b7c7 b8c8 c7a7 c8c4,1959,sp
58PTY,5rk1/5r1p/p3p1pQ/1p2qpP1/4b2R/2p1P2R/P1P3PP/3B2K1 b - - 1 26,e5d5 h6g6 f7g7 g6g7 g8g7 h4h7 g7g8 h7h8 g8f7 h3h7,1932,al op
0pmUt,r5k1/6p1/p3p2p/4Bp1q/3Pr2b/2P1NR2/1P2Q2K/6R1 w - - 7 32,e2g2 h4g3 h2g3 h5h4,1928,ab al mt op
2kkBX,3r2k1/5pb1/2p3p1/p1B1pnPp/qPP1N2P/5P2/PK1R1Q2/8 b - - 0 30,f5d4 e4c3 a4b4 c5b4,1950,ge
CcoHk,r3Rrk1/pp4pp/2n4N/3B4/5p2/3P4/P1qb2PP/4BK1R b - - 5 23,g8h8 h6f7 h8g8 f7d8 g8h8 e8f8,1950,ab al gr mt
5ksf3,r3qrk1/ppp2p2/4n2p/4pQ2/2B1P2P/3P4/PPP2R2/6K1 b - - 5 22,e6g7 f2g2 e8e6 c4e6,1982,fe
9r0Kk,8/4R3/3p4/3k4/1Pn5/2P1pK2/8/8 w - - 4 58,e7e4 c4d2 f3e3 d2e4 c3c4 d5e5,1934,en ga ve
J9z86,2k5/2P4p/5N2/6p1/1R2p1P1/4P1KP/q7/8 b - - 0 48,a2e6 f6e8 e6e5 g3g2 e5e8 b4b8 c8c7 b8e8,1981,en op sp
AjOA7,1r4k1/p2r1p2/2p1pbp1/5q1p/2PP1P2/P1B2QPP/3R2K1/3R4 b - - 2 27,b8b3 g3g4 h5g4 h3g4 b3c3 g4f5,1980,ge
6G7Kq,1k1r4/pp4pp/3pQn2/4n1q1/8/2N5/PP2RPPP/3R2K1 w - - 3 20,d1d6 g5c1 c3d1 c1d1 d6d1 d8d1 e2e1 d1e1,1980,gr mt
AcPDs,4r3/1k3r2/2pP4/1p1b3p/1P2pB2/6PP/3R2B1/4K3 b - - 6 38,e4e3 d2d5 f7f4 d5b5,1939,en fe
9tiHR,8/2k2p2/1pp1p2p/2P1P1p1/1P2KPP1/6P1/8/8 w - - 0 36,f4f5 b6c5 b4c5 c7b7,1933,en ve
CxBsB,r5k1/ppR2ppp/3p4/2nP4/qQ3P2/2PB2P1/2P3K1/8 b - - 0 25,a8e8 b4a4 c5a4 d3b5 e8b8 b5a4,1997,en ga
MD1oE,2r1r1k1/2q1ppbp/p1Np1np1/1p1P4/5P2/1PQ5/PBP3PP/2KRR3 b - - 7 19,h7h5 e1e7 e8e7 c6e7 c7e7 c3c8,1936,sp
BUqaf,r4r1k/2p1q1pp/2pb4/p3np1b/PpN1P3/1B1PBP2/1PP2QPP/4RR1K w - - 0 20,f2g3 e5c4 e3g5 d6g3 g5e7 g3e1,1947,ab
40Fo6,1br2rk1/1b1n1ppp/ppq1pn2/1NpP4/P7/1P1PPN2/1B2BPPP/Q1R2RK1 b - - 0 16,e6d5 f3d4 a6b5 d4c6,1993,ge
ByZbb,5rk1/p1q3p1/6R1/8/1p1p1rQ1/8/P2B2PP/7K w - - 0 32,d2f4 c7c1 f4c1 f8f1,1960,en gr mt op
9Hbo8,r1bq4/pp2kpQ1/2p1p3/4N3/1bBP4/4P1P1/1n2KPP1/R7 b - - 1 17,d8f8 e5g6 e7e8 g6f8,1924,fe
4NOCv,r4rk1/pp3ppp/2p1p3/7Q/3q4/P7/2P2P1R/6RK b - - 1 28,d4e4 f2f3 e4f5 g1g5 a8d8 g5f5,1953,en ve
LcbU6,r7/5kpp/3Q1b2/1q1P3P/4P3/Pp2Bn2/1Pr5/1KNR3R w - - 0 30,e4e5 c2b2 b1b2 f6e5 d6e5 f3e5,1997,al ga op
6ApEh,3Q4/4nk1p/4pNp1/4Pp2/P4q2/7P/6P1/6K1 b - - 5 44,f4e5 d8e8 f7f6 e8h8 f6f7 h8e5,1950,al en op sp
8Sh21,2rr2k1/pb3pp1/1pp1pq1p/8/1PPPQ3/3B4/P4PPP/1R1R2K1 b - - 2 22,d8d4 e4d4 f6d4 d3h7 g8h7 d1d4,1978,ab op
1T2Pe,r2qk2r/2pbbppp/p1np1n2/1p4B1/B2NP3/2N5/PPP2PPP/R2Q1RK1 w kq - 0 10,a4b3 c6d4 d1d4 c7c5 d4d2 c5c4 b3c4 b5c4,1959,ge
8gQZq,r7/2PQ1pkp/5p2/8/4q3/2n2N2/5PPP/1R5K w - - 0 28,c7c8q e4b1 f3g1 b1g1 h1g1 a8a1 d7d1 a1d1,1962,al gr mt
J9aJG,r5k1/p2br1p1/2pN1bQB/3np3/3q4/3P4/PP5P/R5RK b - - 2 27,d5f4 g6f6 d4d5 d6e4,1903,fe
0MkAq,8/1R5p/2p2n2/P1Pp4/3K1k2/6p1/8/8 w - - 0 44,a5a6 g3g2 b7b1 f6e8 a6a7 e8c7,1910,en ve
46UoF,r5k1/5p1p/8/p2P1N2/1p1r4/P5P1/1P5P/2K2R2 b - - 2 33,d4d3 c1c2 d3d5 f5e7 g8g7 e7d5,1996,en ga
HPmS7,4Q3/8/1q2p3/p3bpk1/1p5p/1P3B1P/2P3P1/7K b - - 3 41,b6f2 e8h5 g5f6 h5h8 f6e7 h8e5,1935,al en sp
6evvp,8/pp4k1/7p/3NP1p1/3bnp2/3B3P/1P3rPB/R5K1 w - - 2 34,a1a4 f2d2 a4d4 d2d1 d3f1 d1d4,1924,ab op
DyQ0w,2k1r2r/5pb1/pnN1b2p/1pppB1pQ/6B1/2P5/PP3qPP/2KRR3 w - - 0 20,e5g7 f2f4 c1b1 e6g4 h5g4 f4g4,1912,ga ge
KWoME,4r1k1/ppp2Bpp/6b1/8/5QPq/P2P4/1PP1rRK1/5R2 b - - 0 24,g6f7 f4f7 g8h8 f7e8 e2e8 f2f8 e8f8 f1f8,1952,gr mt
57PUb,7r/5ppp/p1Q2kn1/3p1p2/P2Pn3/1P1B1PqP/3N4/4R2K b - - 2 28,f6g5 d2e4 d5e4 e1g1,1989,fe
EVINV,5N2/5p2/4pk2/6p1/4K2p/6PP/8/8 w - - 0 54,g3g4 f6e7 f8h7 f7f6 e4d4 e7f7,1992,en ve
9LSek,5k2/pq3p2/7Q/2br4/8/P5P1/7P/5R1K b - - 3 31,f8e7 f1f7 e7f7 h6h7 f7e6 h7b7,1974,al en op sp
LV775,8/2k5/Pn5R/8/8/2B1pr1p/1KP5/8 w - - 0 43,c3d4 b6c4 b2c3 e3e2 c3c4 e2e1q,1910,ab en
CMIRa,r2bqr2/p4pk1/2pp1np1/1p2p3/3PP1N1/2PBR1QP/PP3PP1/3R2K1 w - - 0 22,g3h4 f6h5 h4h5 g6h5,1950,ge
84g0r,Qn5k/p1b2Bpp/2p5/4r3/3q1Bn1/2N5/PP4PP/R4R1K w - - 3 18,a1d1 g4f2 f1f2 d4d1 c3d1 e5e1 f2f1 e1f1,1966,al ga gr mt op
EMc9j,3r1bk1/ppq2p1p/1np1PQp1/7N/2p2P2/1P3B1P/P4P1K/6R1 b - - 2 26,b6d5 e6f7 c7f7 f6d8,1983,fe
2lJRv,8/1p5p/p3pp2/2Pp4/3P2p1/k3P1P1/P4P1P/1K6 b - - 1 32,e6e5 e3e4 d5e4 d4d5,1974,en ve
JvjY7,rq1r2k1/3p1pbp/p1nnp1p1/1pB1P3/5P2/1B6/PPP3PP/R2Q1RK1 w - - 0 18,d1d6 g7f8 d6b8 f8c5,1953,op sp
KHyk3,4rrk1/pp4p1/1bp4q/5B1p/8/PbNQ2P1/1P5P/2R2R1K b - - 9 27,e8e3 f5h7 h6h7 f1f8 g8f8 d3h7,1935,ab
J3B3R,r4rk1/1pp1q1pp/p1n1bn2/5pB1/3P4/1Q2PN2/PP2BPPP/R4RK1 w - - 2 14,b3b7 c6a5 b7a8 f8a8,1907,ge
25J7w,4r2k/p5pp/1pn1B3/q4p2/5Q2/P4N2/1K4PP/2R5 b - - 0 29,e8e6 f4b8 c6b8 c1c8 e6e8 c8e8,1978,en ga gr mt op
9p0u2,2k1r3/pp1r1p1p/2p2Bp1/2b1p3/P5B1/4P1P1/P1K2P1P/1R6 b - - 4 22,c5e7 b1d1 e8d8 f6e7,1938,en fe
7qhSw,5rk1/p1R2ppp/1p3n2/3PP1N1/1P3Q2/7P/1q3PP1/6K1 b - - 0 25,f6d5 f4e4 b2a1 g1h2 a1e5 e4e5,1974,en ve
KaxAF,r1b1r1k1/pp2q1p1/4pbQp/3p1n2/5PN1/1P6/P1PN2PP/4RR1K b - - 3 26,e7f7 g4f6 f7f6 g6e8,1900,fe sp
F5MTJ,2k5/pppr1ppp/6q1/4P3/4p3/2P1n2b/PP3PPP/R2QRBK1 w - - 1 21,d1e2 h3g2 f2e3 g2f3 f1g2 f3e2,1965,ab op
GreOT,5rk1/bp1q1pp1/p3p1np/8/1P1pN3/P2P1Q1P/5PPB/2R3K1 b - - 1 25,f8c8 c1c8 d7c8 f3f7 g8f7 e4d6 f7f6 d6c8 e6e5 c8a7,1993,al ga ge op
LcDg9,5b1r/2QRnk2/q4pp1/2BPp2p/8/8/PPP2PPP/2K5 w - - 1 23,c5e7 f8h6 f2f4 h6f4 c1b1 a6f1,1952,en gr mt
FI5sE,8/8/3nK3/8/6P1/4k3/7P/8 b - - 4 56,e3e4 e6d6 e4f4 h2h3,1995,en ve
AeXlN,3Q2bk/1p4p1/7p/8/r7/q4P2/2P3PP/1KNR3R w - - 2 28,d8d4 g8a2 c1a2 a3a2 b1c1 a4d4 d1d4 a2a1,1988,ga sp
MBKtx,r3k2r/pp1n1ppp/2p1pn2/6B1/8/2qB1Q1P/P1P2PP1/1R3RK1 b kq - 3 15,e8c8 b1b7 c8b7 d3a6 b7a6 f3c3,1926,ab al op
1lI0u,rnb1kb1r/1p1n1ppp/p3p3/3pP3/1q6/P1N1BN2/1PPQ1PPP/R3KB1R b KQkq - 0 10,b4b2 a1a2 b2a2 c3a2,1902,ge
JNlvA,6k1/p3R1pp/3p4/1p6/1Kp5/3P3P/1P4Q1/2q2r2 b - - 1 31,f1f7 e7e8 f7f8 g2d5 g8h8 e8f8,1909,al en gr mt
0m9WW,r5k1/pp3ppp/2qb1n2/8/2p3Pr/1PNP3P/PBPQ2P1/R4RK1 w - - 0 18,d2f2 d6h2 g1h2 f6g4 h2g1 g4f2,1987,al fe op
6ShVl,5k2/1p3p2/p2p4/2pP1PK1/2P3Qn/1P1B4/P6q/8 b - - 0 40,h4f3 g4f3 f7f6 g5g4,1957,en ve
JgOMT,8/ppp3Q1/4pr2/3p2k1/7p/P1PB3P/5qP1/7K b - - 10 37,g5f4 g7f6 f4e3 f6d4 e3d2 d4f2,1981,al en sp
Lt7vf,1k1r4/ppp3r1/5N2/2b5/4Q3/P2q2p1/1P2RP1P/4R1K1 w - - 0 27,e4d3 g3f2 g1h1 g7g1 e1g1 f2g1q,1913,ab ga mt
9p3Bf,6k1/pp3p2/4p3/3pPbpP/3P1N2/1q3B2/5QK1/8 w - - 0 38,f4e2 g5g4 f3d5 b3d5,1961,en ge
9mr5w,7k/1pR1Nrpp/p7/2n1P3/8/b5K1/P6r/5R2 b - - 1 27,h2f2 c7c8 f7f8 c8f8 f2f8 f1f8,1974,gr mt
EQB6L,r4n1Q/3q4/5kp1/pp3p2/3P1b2/PBP5/1K3P2/6R1 b - - 1 31,f6e7 g1e1 e7d6 h8f6 d6c7 e1e7,1955,fe
2Ou0v,r4rk1/2q2ppp/bp6/2ppP3/4n3/7P/1P1NNPP1/R1BQK2R w KQ - 2 17,d2f3 a6e2 d1d5 a8a1 e1e2 a1a4,1955,ab fe ve
HA6w3,r2q2r1/4kp1p/pp1N3B/2p3b1/4b3/P3P2P/1P3P1R/R2QK3 w Q - 1 22,h6g5 g8g5 d6e4 g5g1 e1e2 g1d1,1924,sp
4raHg,r4rk1/pp2pp1p/1np1bbp1/3p4/1P4PP/P2PPNq1/2PNBP2/1R1QK2R b K - 2 13,g3g4 f3d4 g4g2 e2f3 g2h1 f3h1,1944,ge
31qeI,5rk1/5p1p/Rp2p1p1/4N3/3P3Q/2n1qP2/P5PP/5BK1 w - - 6 29,g1h1 c3e2 f1e2 e3c1 e2d1 c1d1 h4e1 d1e1,1941,gr mt op
Bw48o,8/1p4p1/p2k4/8/PP1K3P/8/8/8 b - - 0 55,b7b5 a4b5 a6b5 h4h5,1970,en ve
H2PpI,5r1k/pp4p1/7p/3B4/3N4/2P1p1P1/PP3q1P/3Q3K w - - 1 28,d1e2 f2e2 d4e2 f8f1 h1g2 f1f2 g2g1 f2e2,1958,en ga
IN5AN,r3k2r/p2n4/1p1p2pp/q1pPp3/2P1n1b1/2P2N2/P1Q1B1PP/1RB1K2R w Kkq - 0 16,c2e4 g4f5 e4h4 f5b1,1952,sp
FAIDM,2r3k1/1p3p2/p3pPr1/4P2Q/3qpB1P/1P6/1P4PK/5R2 b - - 2 34,c8c2 h5g6 f7g6 f6f7 g8f7 f4e3 f7g7 e3d4,1956,ab en op
Cm94e,4r1k1/pp4p1/3b2b1/7p/3P4/6P1/PP2B2Q/7K w - - 5 36,e2h5 e8e1 h1g2 g6e4 g2f2 e1h1 h2h4 h1h4,1941,en ge
HUO71,3r2k1/5Qpp/2pr1n2/1p6/6q1/1B6/PP5P/K3RR2 b - - 0 33,g8h8 e1e8 d8e8 f7e8 f6e8 f1f8,1900,gr mt op
Bn54G,3r1rk1/5p2/2pP1b2/6pq/5Bn1/2N3P1/PPPQ3P/4RRK1 w - - 0 27,f4e3 d8d6 d2g2 g4e3 e1e3 f6d4,1901,fe
15NWK,r3kb1r/pppq1ppn/3pn2p/3NP3/8/5N2/PPQ2PPP/R1B1R1K1 w kq - 2 14,d5c7 d7c7 c2c7 e6c7 e5d6 c7e6,1992,ve
5MmyR,1R6/p4ppk/2Q2n1p/2Pp3r/3P4/4qN1P/P3N1K1/5B2 w - - 0 37,c6c8 f6e4 c8g4 e3f2 g2h1 f2f1 h1h2 f1e2,1965,al ga
I5Anz,2kr3r/p1P2pp1/1p6/1q1p2Pp/4p2P/2P2PB1/5K2/Q5R1 b - - 0 33,d8d7 a1a7 b5c5 f2g2 d7c7 a7a8 c8d7 a8h8,1949,en sp
H4Lhc,r4rk1/pp1q1ppn/6Qp/3NPR2/1b1p4/1B6/PPP3PP/R1B3K1 b - - 0 16,f7g6 d5e7 g8h8 e7g6,1908,ab mt
D0pJJ,r4rk1/ppQ3pp/2n1p3/3qp3/8/8/PPP2PPP/R1B2RK1 w - - 3 17,c1e3 f8f7 c7f7 g8f7,1932,ge
3q3J3,2b2rk1/pp4pp/2n5/3Q2N1/8/7P/1Pq3PK/3R4 b - - 1 24,g8h8 g5f7 f8f7 d5d8 c6d8 d1d8 f7f8 d8f8,1948,gr mt op
EcCr8,rn4k1/pp1q2pp/8/3p4/6bP/2PQBrb1/PPB3K1/RN5R b - - 1 19,d7f7 d3h7 g8f8 e3c5 f8e8 c2g6,1966,fe
3N0hC,8/k4r2/p3R3/1pr2P2/1Pq5/7P/P4QPK/8 w - - 0 48,b4c5 c4e6 c5c6 a7a8,1997,en ve
BZKe8,1k5r/pp1b2pp/4nq2/8/3P4/5P2/PPQ4P/RN2R1K1 w - - 2 22,d4d5 e6d4 c2f2 d4f3 g1h1 f3e1,1996,ga
18nk1,6r1/1kp3p1/1p3p1p/1r1p4/p2P1Q1P/P2RP3/qPP2P2/2K3R1 w - - 8 30,d3c3 a2a1 c1d2 a1g1 f4c7 b7a6 c7d7 g1f2,1930,en sp
FSI1Y,3r2k1/p4ppp/1p6/1b1qP3/3p4/3Q1P2/PP2N1PP/3R2K1 w - - 3 23,d3d4 d5c5 g1f2 d8d4,1940,ab en fe
Iem7p,rn3rk1/ppp2ppp/4bn2/5q2/1PP5/P2P1N2/3BB1PP/1N1QKR2 b - - 6 13,f5g6 f3h4 g6g4 e2g4,1921,ge
8mPnP,4kbnr/pQ1b1ppp/5q2/3P2N1/8/8/PPr2PPP/RNB1K2R w KQk - 0 11,e1g1 f6f2 f1f2 c2c1 f2f1 f8c5 g1h1 c1f1,1964,al gr mt op
DXQHE,1r3rk1/1bq1bNpp/8/p1p1p3/1p1nP3/P2PQ3/BPP3PP/R2N1RK1 w - - 1 20,f7e5 b4b3 f1f8 b8f8 a2b3 d4b3 c2b3 c7e5,1941,ve
0a7eA,1r2k2r/3b1pp1/nqpP1n1p/p3B3/8/P4NP1/2PQPPBP/2KR3R w k - 3 18,d2c3 b6b1 c1d2 f6e4 d2e3 e4c3 d1b1 c3b1,1973,ga
Hdsjy,6k1/1p3ppp/2pp3r/p7/2P1q3/1P1NP1Pb/P4P2/2RQ1RK1 w - - 3 23,d3f4 h3f1 g1f1 h6h1 f1e2 h1d1,1980,al sp
KZBOY,r1b2rk1/5pQp/1q2p1p1/p2p4/3N1P2/1P1R4/PBP3PP/5R1K b - - 0 21,g8g7 d4f5 g7g8 f5e7,1916,ab mt
677Nn,r1b1k3/p1p2p1p/2p1p1r1/3n1qB1/2P1pP1Q/8/P1P3PP/2KR2NR b q - 0 15,f7f6 g2g4 f6g5 g4f5 g5h4 f5g6,1978,ge
4ZZhS,4r1k1/1R2bppp/3Q4/3PP3/2p5/2q2N2/5PPP/rR4K1 w - - 1 26,d6e7 c3c1 f3e1 c1e1 b1e1 a1e1,1975,gr mt
0SPjD,2rr2k1/pp2bppp/4p3/1q1pN3/3PnBPP/2P5/PPQ2P2/2KR3R w - - 1 17,f2f3 c8c3 c2c3 e4c3,1955,fe
MWWdq,8/8/2k2p2/pp1p1Pp1/3K2P1/PP5P/8/8 w - - 1 39,b3b4 a5b4 a3b4 c6d6 d4d3 d6e5 d3e3 d5d4 e3f3 e5d5,1952,en ve
6ZKPN,2rqr1k1/1p1b1pbp/6p1/1nQ5/5N2/2BP2P1/PP3PBP/2R1R1K1 w - - 1 19,c5b4 e8e1 c1e1 b5c3 b2c3 g7c3 b4e7 c3e1,1947,ga
7UTOb,r2r3k/pp2npp1/2p1p2p/2q1P3/2P3Q1/1R5P/2PB1PP1/3R2K1 b - - 4 27,a8b8 d2b4 d8d1 g4d1 c5e5 b4e7,1991,sp
7WJ58,2r1kr2/p3n1pp/3p4/4p3/1Q2p1q1/1B2B3/PP2KP2/R3R3 w - - 4 24,e2d2 f8f2 e3f2 e4e3 e1e3 g4b4,1941,ab op
86Amx,5k2/1p2p2Q/3p1rB1/8/2pPP3/p1q5/P1P3P1/3R2K1 w - - 7 30,g6f5 c3e3 g1f1 f6h6 h7h6 e3h6,1979,en ge
JFggm,1r2Rrk1/6pp/7N/3B1p2/n2P4/8/1q3PPP/6K1 b - - 5 36,g8h8 h6f7 h8g8 f7d8 g8h8 e8f8,1905,ab al gr mt
8GFfA,r5q1/4p3/2p1b1k1/p2pQ1b1/1p1P2P1/4P3/PPP5/1K3R2 b - - 4 27,g8g7 e5e6 g6h7 f1f7,1934,en fe
B8bDZ,2kr3r/p4p2/Ppp1b3/1Nbpq2p/6p1/4P1P1/1P1QB1PP/2R2RK1 w - - 2 24,c1c5 b6c5 b5a7 c8d7,1976,ve
3ABqy,r2q1rk1/2p2ppp/p1pbb3/4N3/2P5/8/PP1P1PPP/R1BQR1K1 w - - 1 14,b2b3 d6e5 e1e5 d8d4 c1a3 d4e5,1905,al ga
0fKse,b4r1R/p4r1R/1p2pkp1/4P3/2P5/5P2/P3B3/4K3 b - - 0 33,f6e7 h8f8 e7f8 h7h8 f8g7 h8a8,1938,al en fe sp
2fWAu,r2qrk2/p1pb1ppQ/1p1n1b2/3P2NP/2P1p3/2P5/P1B2P2/1RB2RK1 w - - 0 23,g5e4 d7f5 h7h8 f8e7 e4d6 e8h8,1989,ab ge
Fqs1E,8/6pk/p6p/1p1Bp2P/1n2P3/1P1q4/PP6/1K4Q1 w - - 7 41,b1a1 b4c2 a1b1 c2e1 b1a1 d3d1,1923,ab en gr mt
1xA4Y,6k1/7p/3qp1p1/p1p2p2/8/PPQ4P/1P3KP1/8 b - - 1 37,d6d4 c3d4 c5d4 b3b4 a5b4 a3a4,1929,en ve
1Z43d,r1b1kb1r/ppp1qppp/2n2n2/8/2B5/1QNp1N2/PP3PPP/R1B2K1R b kq - 3 9,c8g4 b3b7 a8b8 b7c6,1920,ga
KpVjl,2kr2r1/p1p1bp1p/2p2p2/2q1p3/8/P1B2P2/1PP1Q1PP/R2R3K b - - 0 18,h7h5 c3b4 c5b6 b4e7,1971,sp
DTe6N,r4rk1/5pp1/p1R4p/4p1q1/1P1bP3/pB3P2/4QP1P/6RK b - - 4 31,g5f4 g1g4 f4g4 f3g4,1974,ge
3ql2p,r2k3r/ppp2Rpp/2p5/8/2P1Q3/4b3/PPK1P3/RN4q1 b - - 2 17,d8c8 e4f5 c8b8 f7f8 h8f8 f5f8,1962,gr mt
LobKY,3r1rk1/2R2ppp/1q2p3/p3P1Q1/1p4N1/1n3P2/6PP/2R4K b - - 1 29,b3c1 g4h6 g8h8 h6f7 f8f7 g5d8 f7f8 d8f8,1900,al fe ga mt
5gbM7,8/8/8/pk4pp/5p2/P1K2P1P/6P1/8 b - - 1 49,a5a4 c3d4 b5c6 d4c4,1917,en ve
C7Nlv,3r4/3P4/8/1N3k2/8/1P1K1pb1/P2R4/8 w - - 1 47,d3e3 g3f4 e3f3 f4d2 b5d4 f5f6,1930,en sp ve
0Ovuz,r6r/1pp1nkpp/p1n1b3/4P3/8/1Q6/PPPN2PP/2K3NR w - - 2 17,b3b7 a8a7 b7a7 c6a7,1981,ge
41iK8,5rk1/p4Qpp/2p5/2q5/4P1b1/PB6/1r4PP/3R1R1K b - - 0 27,f8f7 d1d8 c5f8 b3f7 g8h8 d8f8,1976,fe gr mt
IVYml,7r/pR5p/1pQrk3/4q2P/2P4b/2N5/PP6/2K2R2 w - - 1 29,c6c7 e5e3 c1c2 e3d3 c2b3 d3f1,1907,ga
DEXkC,4r3/p1q2pkp/5Q2/8/3p4/7P/P1n3P1/5R1K b - - 1 29,g7f8 f6h8 f8e7 f1f7 e7f7 h8h7 f7e6 h7c7,1968,ab al en op sp
AjRtD,r4rk1/p2n1p2/2p3p1/1p1p2p1/3P4/2NB1q2/PPP2P1Q/1K5R b - - 1 21,f3h5 h2g2 h5h1 g2h1,1983,ge
3ELHK,r3k2r/pp2ppbp/2n1b1p1/1B6/8/1N2B3/qPPQ1PPP/2KR3R b kq - 3 12,e6b3 b5c6 b7c6 d2d7 e8f8 d7d8 a8d8 d1d8,1953,gr mt op
KxTYL,r4Nk1/5ppp/3Qpb2/2R5/8/1R5P/1P2bPPK/1q6 b - - 0 28,a8f8 b3b8 f6e7 b8f8 e7f8 c5c8,1980,fe
BYizh,8/4pp2/p5p1/3p2P1/1P2kP2/7r/PKP5/5R2 b - - 2 31,h3f3 f1f3 e4f3 a2a4 f3f4 b4b5 a6b5 a4a5,1939,en op ve
FTHma,3k3r/p3pp2/2Bb3p/2p3p1/8/2P1B3/q1PQ3P/3K3R w - - 0 23,e3c5 a2a1 d1e2 a1a6 e2f2 a6c6,1918,ga
1KbIW,4r1k1/2b2pp1/2p3qp/1pPp4/1P1Q2b1/4PN2/4BPPP/R5K1 w - - 1 21,g2g3 g4f3 e2f3 c7e5 d4d1 e5a1,1987,sp
GgtQX,r1b2rk1/2p2ppp/p2q4/3N2B1/1p1nPpP1/1B1PbP2/PP4QP/R3K2R b KQ - 1 18,f7f6 d5e7 g8h8 e7g6 h7g6 g2h3,1958,ab mt op
KkOci,r3r1k1/1p1q1p2/p6p/3p2p1/P2Pnn2/5N1P/1PB2PP1/2R1RQK1 w - - 4 26,f3e5 e8e5 d4e5 e4d2 f1e2 f4e2,1933,ge op
2CGDl,6k1/2p1q2p/Q5p1/5r2/5n2/1PBP4/1PP3PP/R5K1 w - - 1 23,a1e1 e7e1 c3e1 f4e2 g1h1 f5f1,1971,en gr mt op
9DYRi,5rk1/1P1b3n/1q1p4/3Pp3/P3Pb1p/2N2Pn1/2R1B1PB/4QRK1 w - - 3 33,e1f2 f4e3 h2g3 h4g3,1983,fe
8750l,8/1N4k1/4Q1pp/1P2p3/P4pK1/4P2P/5PP1/2q4r b - - 1 39,c1c7 b7d6 h6h5 g4f3,1942,en ve
K9crD,8/2p3pp/2k1rp2/p1P2N2/Q4n2/1P3q2/P4P1P/6K1 b - - 6 30,c6c5 a4a5 c5c6 f5d4 c6b7 d4f3,1941,en ga
IH1vq,7R/6p1/8/4r2b/2PQ2k1/8/P2K4/7q b - - 2 50,e5e4 d4g7 g4f3 h8f8 e4f4 g7b7 f3g3 b7h1,1966,en fe sp
4o0E9,r2n4/pprnkp1p/3Np1p1/q7/2BP1Q2/8/PP3PPP/3R1RK1 b - - 7 21,a5b4 d6f5 g6f5 f4c7,1918,ab
4tsOJ,2rqnrk1/1Q3pp1/1p1bp2p/p1ppB3/3P4/2P1P2P/PP1N1PP1/1RR3K1 w - - 4 18,e5d6 e8d6 b7a6 c5c4 b2b3 c8a8 a6a8 d8a8,1919,ge
9Wz6P,r3r2k/p1p1BQpp/1p6/4P3/3P2b1/2q1p1P1/P3R2P/5RK1 b - - 3 23,g4e2 e7f8 e8f8 f7f8 a8f8 f1f8,1928,gr mt op
4cd9L,2r1r3/1pP2pk1/8/pPR5/8/4PqPK/P4P2/2Q2R2 w - - 1 29,c5g5 g7f6 c1a1 f6g5,1928,en ve
Iwitp,8/5pk1/4pn2/2R5/r5p1/8/5PP1/1R4K1 w - - 0 34,b1b7 a4a1 g1h2 g4g3 h2g3 f6e4 g3h2 e4c5,1942,al en ga
0TcR6,1r4k1/1r2bp1p/pBpRb1p1/2P1p3/N3P3/P5P1/1P3P1P/4R1K1 w - - 4 21,d6c6 e6d7 c6c7 d7a4 c7b7 b8b7,1921,sp
GujYT,r1bqk2r/ppp2ppp/1n3n2/4P3/1bp1PB2/2N5/PP3PPP/R2QKBNR b KQkq - 2 8,f6e4 d1d8 e8d8 e1c1 d8e7 c3e4,1992,ab
KhdsT,r3r1k1/pb1n1p1p/6p1/1pp1PpBq/2pP3P/2P3R1/P1BQ1P2/R5K1 b - - 3 22,h7h6 c2d1 h6g5 d1h5,1950,ge
6aKkv,8/1R3pk1/3R1n1p/2p1p1p1/2P1Pn2/3Q4/5PPP/r3rBK1 w - - 4 32,d6f6 e1f1 d3f1 f4e2 g1h1 a1f1,1964,fe gr mt op
LNM5i,3r2k1/5ppp/8/pP3P2/5NP1/P4BnP/1pK5/8 b - - 4 32,d8d4 b5b6 d4d2 c2b1,1970,en ve
MlCEZ,3R4/3pn1k1/1p3pp1/2p4p/2P1q2P/2P3PK/3Q4/8 w - - 0 39,d8d7 e4h1 d2h2 h1f1 h2g2 f1f5 h3h2 f5d7,1913,en ga
Hrdf1,7k/pp6/6q1/2pp4/3K1P2/2P1P3/PP1Q4/4R3 w - - 0 42,d4c5 g6b6 c5d5 b6d8,1962,en sp
1SJqh,2b1r3/5k1p/p2r2p1/3pRpP1/2pK1P1P/P1B5/1P6/3R4 w - - 3 40,e5d5 d6d5 d4d5 e8d8,1921,al en
7hfEa,5rk1/6p1/1P1bpnpp/8/3P4/R1q1B2P/4QPP1/1R4K1 b - - 0 31,c3a3 e3c1 a3c3 e2e6 g8h7 e6d6,1941,ab ga
LlaS6,4b1N1/8/4k1p1/7p/8/P5P1/4K2P/8 w - - 3 45,e2e3 e6f7 g8h6 f7g7 h6g4 h5g4,1914,en ge ve
4W6K4,5rk1/R5pp/2N1p3/3pNp1K/4nPPP/8/4br2/3R4 b - - 0 29,f5g4 c6e7 g8h8 e5f7 f8f7 a7a8 f7f8 a8f8,1957,gr mt op
HJ0HQ,rn1qkb1r/pp3ppp/2p1pn2/5bN1/2B5/2NP1Q2/PPP3PP/R1B1K2R b KQkq - 0 8,f8e7 g5f7 e8f7 f3f5,1931,fe
55aOl,4r1r1/pp6/6k1/6p1/3P1pK1/2P2P2/PP3P2/R5R1 w - - 4 35,a1e1 g8h8 g1h1 e8e1 h1h8 e1g1 g4h3 g1h1 h3g2 h1h8,1909,en sp
GZFDO,rn1qrbk1/1b3ppp/p4n2/1ppPN3/5B2/P1NB4/1P3PPP/R2QR1K1 b - - 0 14,f6d5 d3h7 g8h7 d1h5 h7g8 h5f7,1949,al op
LAFBo,rn1r2k1/pp2bpp1/2p1pn1p/4N3/7B/3B4/PPP2PPP/3RR1K1 b - - 5 16,b8d7 e5d7 d8d7 h4f6 e7f6 d3h7 g8h7 d1d7,1926,ab
Bti01,2rq1r2/3bppbk/2np2pp/1p1N4/4N3/1P2BPP1/P2Q2BP/3R2K1 b - - 1 20,f8e8 e3b6 d8b6 d5b6,1913,ge
Fx2HD,Q4k1r/p3bppp/8/2N5/3r1q2/3PR2P/PPP5/7K b - - 1 25,d4d8 a8d8 e7d8 c5d7 f8g8 e3e8,1963,gr mt op
5KO6j,r4rk1/pp4p1/2p1R2p/3n4/2q5/2B5/PPQ2PPP/5RK1 w - - 0 21,e6h6 c4f1 g1f1 d5e3 f1g1 e3c2,1928,al fe op
3xfRV,5rk1/pp1q2p1/2p1R2p/3nQB2/3P4/P6P/1P3PP1/6K1 w - - 1 31,e6f6 g7f6 f5e6 g8h8,1989,en ve
4CvSt,1r2r1k1/1p2qppp/8/QRp1n3/2P1P1P1/5P2/P3B1P1/1R4K1 w - - 0 25,b5c5 b7b6 b1b6 b8b6 a5b6 e5d7 c5c7 d7b6 c7e7 e8e7,1957,al ga
2c4pU,6rk/2p1nR1p/2Qp2p1/3P4/2P2P2/2PK2Pb/7r/8 w - - 0 34,f7e7 h3f1 d3d4 h2d2 d4e3 d2e2 e3f3 e2e7,1988,en sp
FXA8b,7k/5qp1/5p1p/3p1P2/4p1R1/6QP/r1r3P1/1R5K b - - 3 36,c2g2 g3b8 h8h7 g4g2 a2g2 h1g2,1952,ab en
37C8E,r1b1k2r/p3ppbp/2p3p1/3nP3/8/2N2Q1P/PqPB2P1/2R1KB1R b Kkq - 2 15,e8g8 c1b1 b2c2 f1d3 c2c3 d2c3,1932,ge
AnLUJ,qr4k1/2bb1ppp/p2p4/3P4/8/5PP1/P1Q3KP/1R2R3 b - - 6 26,a8d5 b1b8 c7b8 c2c8 d7c8 e1e8,1907,gr mt op
Defkd,3q1k1r/5p2/3p1pb1/8/3QP1P1/3B3P/r7/3R1RK1 w - - 0 25,d4f6 d8b6 f1f2 h8h3 d3e2 a2e2 f6d6 b6d6,1934,fe
8wh3D,8/3Pk1p1/2K3p1/2N5/1p6/8/6PP/3r4 b - - 4 52,d1d7 c5d7 b4b3 d7b6 b3b2 b6d5 e7f7 d5c3,1981,en ve
D4ksd,4k3/2p4p/b2p2p1/p2P3n/1pNQp3/1P3r2/P1P1KR2/1R4q1 b - - 9 32,g1b1 d4e4 e8d8 f2f3 h5g3 f3g3,1915,ga
In9BA,rnb1k2r/pp3ppp/4pn2/q5B1/1b1P4/8/PP1N1PPP/2RQKBNR b Kkq - 6 9,a5g5 c1c8 e8e7 c8h8,1903,sp
Iudqy,2b3k1/5p1p/p4qPQ/2pr4/2pN2P1/5P2/PK2n3/3R3R b - - 2 27,d5d4 g6h7 g8h8 h6f6,1913,ab mt
CUPAG,2r3k1/5p1p/p1p1bqpb/3p3n/8/BPpPRN2/P1P2PPP/1RQ3K1 w - - 6 28,e3e6 h6c1 e6f6 c1a3 f6f7 g8f7,1929,ge
3hvvq,Qn2r1k1/5p2/p7/2p3p1/1p1qn3/1B4P1/PP4PP/R4R1K w - - 3 23,a1d1 e4f2 f1f2 d4d1 b3d1 e8e1 f2f1 e1f1,1925,al ga gr mt op
APK8f,8/8/8/4N1kp/2P3b1/1P6/1P6/1K6 w - - 1 43,e5d3 g4f5 b1c2 h5h4 c2d2 f5d3,1953,en fe
GdUip,8/1q2Rp1k/5Qpp/2p5/2rp2P1/8/6P1/6K1 b - - 1 37,b7b1 g1h2 b1b8 g2g3 c4c2 h2h3,1985,en ve
0xJtx,8/pp1R3p/6p1/4Pk2/5P1r/PP6/8/2K5 b - - 2 36,f5f4 d7d4 f4e5 d4h4,1960,en sp
8xbfe,6k1/1R6/7P/3p4/3PbB2/7p/6r1/5K2 b - - 2 52,h3h2 h6h7 g8h8 f4e5 g2g7 e5g7 h8h7 g7e5,1909,ab en
9gqpa,rn2k1nr/pbpp1ppp/1p2p3/8/2PPP3/2PB1N1P/P3KPq1/R1BQ3R b kq - 0 9,f7f5 f3h4 g2h1 d1h1,1967,ge
IzhX9,R7/4k2p/1q6/3B1pp1/1P6/2PN1P2/4rRPP/6K1 w - - 4 39,a8h8 b6f2 d3f2 e2e1,1923,en gr mt op
CrPAm,1r1k1b1r/p4ppp/1pQpq3/2n1p3/1P6/4BN2/P4PPP/2R2RK1 b - - 0 18,e6d7 f3e5 d6e5 f1d1 d8e8 d1d7,1940,fe op
3C67O,4k3/2pb4/1p1p4/3Pp3/2P1P2p/pBP4P/5pP1/5K2 b - - 1 46,d7a4 b3a4 c7c6 a4b3,1964,en ve
DGtfK,6k1/p6p/1p4pP/2q2p2/3r1P2/PQ6/6PK/8 b - - 1 37,g8h8 b3f7 d4d7 f7e8 c5f8 e8f8,1993,en ga mt
FGRRA,6Q1/8/3p2k1/1p1P1r1p/p4p1q/P5p1/1P3PP1/3R2K1 b - - 1 45,g6f6 g8d8 f6f7 d8h4,1962,en sp
L9QN9,5rk1/2p1b1pp/3p4/4p1n1/8/1P1QNq2/1B3PNP/5RK1 w - - 7 24,d3d5 f3d5 e3d5 g5h3 g1h1 h3f2 f1f2 f8f2,1965,al
5iDi0,r1b1k1nr/ppp2p1p/3p1qnb/8/3PPNpP/2P2pP1/PP5Q/RNB1KB1R b KQkq - 2 12,g8e7 f4h5 f6e6 c1h6,1942,ab
BbNaq,r3kb1r/5ppp/p1p2n2/2Ppp1q1/1P4b1/4P1Q1/PBP2PPP/RN2K1NR w KQkq - 6 10,b2e5 f6h5 h2h4 h5g3 h4g5 g3h1,1972,ge
DrtiJ,r6k/pp4pp/4Q3/3Pn3/8/4q3/PP2BrPP/3RR1K1 w - - 4 26,e2f3 f2e2 g1h1 e2e1 d1e1 e3e1,1952,ab gr mt
517gx,r1b2rk1/pp1nqpbp/2pp1npB/4p3/3PP2P/2N5/PPPQNPP1/2KR1B1R w - - 2 10,h4h5 g7h6 d2h6 f6g4 h6d2 g4f2,1901,fe
0QUiR,6k1/7p/2KP1P2/p5PR/8/1p1r4/8/8 w - - 0 54,d6d7 b3b2 h5h1 a5a4,1966,en ve
Hnvqd,r2q1rk1/pb1nbpp1/1p5p/4PB2/P1nP4/2P2N2/6PP/RNBQ1RK1 w - - 1 17,b1d2 c4e3 d1e2 e3f5,1939,ga
KHYSj,3r4/pb3k1p/1q2P1p1/2R5/3Q3P/6P1/7K/8 b - - 0 37,f7e7 d4g7 e7e6 c5e5 e6d6 g7e7 d6c6 e5e6 c6b5 e6b6,1900,en sp
J6nfi,8/ppp3k1/5R2/2P4P/4r1PK/8/8/8 w - - 1 45,h4g5 e4g4 g5f5 g4f4 f5f4 g7f6,1988,al en
C8ftl,q1r5/1b2kppQ/p2p1b2/4p3/4P3/1P1B1P1P/P3N1P1/3R2K1 w - - 2 32,e2g3 c8h8 g3f5 e7d7 h7h8 a8h8,1964,ge ve
0Mvwc,rn2Q1k1/ppp2ppp/8/2b5/2P3b1/3P1qP1/P2B1P1P/R3R1K1 b - - 1 18,c5f8 e8f8 g8f8 d2b4 c7c5 b4c5 f8g8 e1e8,1921,al gr mt op
9j7Pg,r5k1/5p2/4p2p/5Pq1/2PbB3/5Q1P/2R2P2/7K w - - 5 42,f3g3 a8a1 h1g2 a1g1 g2g1 g5g3,1912,al en fe
29Aml,8/pp1Q1k2/2p2q2/2P2B2/1Pn1P2p/8/P3K3/8 b - - 2 47,f6e7 f5e6 f7f6 d7e7 f6e7 e6c4,1993,en ga
GNq58,3r2k1/Rr1qbpp1/1P2p2p/2p1p3/4P3/1P3Q2/R3BPPP/6K1 b - - 0 31,d7c6 a7b7 c6b7 a2a7 b7b6 a7e7,1988,sp
0r1H3,7r/5pk1/1p4p1/pP1q4/P2Nn3/3nPNP1/5PK1/Q6R b - - 8 35,h8h1 d4e6 g7g8 a1g7,1968,ab mt
DoBaa,4rrk1/pp4b1/2p3R1/3n1p1p/3P3q/2PB3P/PP3PP1/R2Q2K1 b - - 0 21,e8e7 g2g3 h4h3 d3f1 h3g4 g6g4,1935,ge
57VUF,2r3k1/p5pp/5p2/3p3n/3P3P/Q1Nq4/PP3PPB/4R1K1 w - - 0 27,e1e3 d3b1 c3b1 c8c1 e3e1 c1e1,1917,ga gr mt op
E0JkC,3qbrk1/pR3pnp/6p1/2pp2N1/5PPP/2Q5/PP2B3/6K1 b - - 1 28,c5c4 c3g7 g8g7 g5e6 g7f6 e6d8,1937,al fe op
0Potl,8/5p2/4k3/1PB3p1/P1K3P1/7r/8/8 b - - 1 43,h3h4 b5b6 h4g4 c4b5 e6d7 a4a5,1990,en ve
8JJ46,r2qk2r/p1p2pp1/2p4p/3pP3/Q5b1/2PB1P2/PP3b1P/R1B1R1K1 w kq - 0 15,g1f2 d8h4 f2g1 h4e1 g1g2 g4d7,1901,al sp ve
FBe5B,5Q2/7r/p5pk/1p6/8/4P2P/6PK/4q3 b - - 5 38,h6g5 f8f4 g5h5 g2g4 h5h4 g4g5 h4h5 f4g4,1988,ab en mt
8h7xo,r4rk1/5ppp/p4n2/1p1p1N2/2p3P1/2P1PP1q/PP6/2RQR1K1 b - - 0 24,a8e8 c1c2 g7g6 c2h2 h3h2 g1h2,1951,ge
Jc1Kc,2r1q1k1/pb1Q1ppp/1p6/4N3/P3p3/1P2P1P1/5P1P/3R2K1 b - - 2 25,e8e5 d7c8 b7c8 d1d8 e5e8 d8e8,1934,en ga gr mt op
AJCeD,r1bq4/pp3k1Q/5bp1/8/8/3Pr2P/PPP3P1/1R3RK1 b - - 0 18,f7f8 h7h8 f8e7 h8f6,1949,fe
4FrEJ,1r5k/p2bq1bp/2Q3p1/4pp2/2B4P/2N2P2/PPP3P1/1K5R w - - 2 25,c6c7 b8c8 c7a7 c8c4,1961,sp
1xaRZ,1nb1r2k/1p2r3/1Pp1N2p/4Q1pn/2B1Pp1q/7P/P4PP1/1R2R1K1 b - - 0 29,h8h7 e6f8 e8f8 e5e7,1994,ab al
Drv26,3q2k1/Q4p2/5p1p/6r1/3p4/3P4/PrP2RPP/R5K1 w - - 0 22,a1f1 g5a5 a7a5 d8a5,1960,en ge
5SlND,r5k1/4R1pp/2pB1p1r/3p4/P2Pb3/5PP1/7q/R3QK2 b - - 2 36,e4f3 e1e6 g8h8 e7e8 a8e8 e6e8,1972,gr mt
3p8FR,6k1/6pp/4b1p1/1pP5/1P1p1b2/8/6PP/4R1K1 b - - 1 42,g8f7 e1f1 g6g5 g2g3 e6c4 f1f2 d4d3 g3f4,1917,en fe
4r86p,8/pp6/2p3k1/3p3p/PP1PpP1K/4P3/8/8 b - - 5 35,a7a6 a4a5 g6f6 h4h5 f6f5 h5h4,1987,en ve
7srW2,2k5/1p3R1p/p1np2pb/1r6/7P/1PqP2Q1/3NR3/1K6 w - - 2 34,g3d6 b5b3 d2b3 c3b3 e2b2 b3f7,1956,ga
KbFLR,3qk2r/8/pp2pp2/2p3Nn/P1Pr3P/3P1Q2/1P6/2KR1R2 b k - 1 26,d4f4 f3c6 d8d7 c6a8 e8e7 a8h8,1968,sp
3Hlgw,Bq5r/5p1p/p2kb3/1ppN1p2/8/6P1/PPP2P1K/3RR3 b - - 3 22,h7h5 d5b4 d6e7 b4c6,1969,ab fe
1ieua,r3r1k1/p1q2pp1/2p2n2/5Q2/4Pb2/P1N4P/1P2BPP1/1R3RK1 w - - 3 23,e2f3 f4h2 g1h1 e8e5 f5f6 g7f6,1934,ge
HdBrI,4Q3/6R1/1k1qpp2/8/7r/3p4/PP4PP/2K4R w - - 10 45,h1d1 d6c5 c1b1 c5c2 b1a1 c2d1,1969,en ga gr mt
JNI3S,8/8/8/1p1k1p1p/3P2pP/P3K1P1/8/8 w - - 0 37,e3f4 d5d4 f4f5 d4e3,1966,en ve
Gqw4u,3r3r/2k2p2/2n4q/1p1p2p1/1P4P1/4RBP1/5P2/2RQ1K2 w - - 2 34,f3d5 d8d5 d1d5 h6h1 d5h1 h8h1 f1g2 h1c1,1916,op sp
DzbbD,r6r/1p1k2bp/p1n2q2/4p2B/3pP3/8/PPPQ1BP1/2KR3R b - - 4 21,g7h6 h5g4 d7c7 h1h6,1998,ab
JzysU,r1bqk2r/pppp1pp1/3bpn1p/8/3PP1Q1/2NP3N/PP3PPP/R1B1K2R w KQkq - 3 12,g4g7 h8h7 g7h6 h7h6,1968,ge
KRT6z,2r3k1/pp1nqrp1/5pRQ/3ppR2/3P4/1PPN4/P5PP/6K1 b - - 3 30,d7f8 f5h5 f8g6 h6h7 g8f8 h7h8 g6h8 h5h8,1924,fe ga gr mt op
DSjEV,1r3rk1/p6p/6p1/3Qb3/4p3/2P1Bq2/P2K1P2/2R1R3 b - - 13 49,f8f7 d5e5 f7d7 d2c2,1935,ve
L0Suh,r3k2r/pb2qp2/1pppP2p/1N2b1p1/2P1P3/1P1B2P1/P5PP/2RQ1RK1 b kq - 0 17,c6b5 f1f7 e7e6 f7b7 e8c8 b7a7,1959,sp
K3WJS,5r1k/1p4p1/p2pBr2/P2Pp2p/qPP4b/3QB3/4K3/2R3R1 w - - 6 31,c1f1 a4a2 d3d2 a2c4,1917,al
KEn6z,r4r2/1b1nqpbk/p2p2pp/2p5/2P1PPP1/3R1N2/P1B1Q3/2BR2K1 b - - 3 26,e7e4 f3g5 h6g5 d3h3 h7g8 c2e4,1994,ab op
9pD68,r3r1k1/pp1q1ppp/2p5/3p1p2/N2PnQ2/P3P3/1PP2PPP/R4RK1 w - - 6 16,f2f3 g7g5 a4c5 d7c8 c5e4 g5f4,1985,ge
HKTFK,r1b1Qnk1/pp4pp/4p3/2bpP1B1/6PK/1q6/7P/R4R2 b - - 1 26,b3d3 e8f7 g8h8 f7f8 c5f8 f1f8,1976,al gr mt op
FkW51,3r1k2/pp3pbQ/4p3/3q2r1/3NR1P1/2P5/PP3PK1/7R w - - 17 37,c3c4 g5g4 g2f3 d5e4 h7e4 g4e4,1911,fe ga
JQ6dI,5r2/8/8/2P2K2/1kp1R3/7P/6P1/8 w - - 1 50,f5e5 f8e8 e5f4 e8e4 f4e4 c4c3 e4d3 b4b3,1989,en ve
5Gbj4,6k1/p6p/4p3/q7/4bP2/4B2P/PP1K1P2/3Q4 w - - 7 40,d2e2 e4f3 e2f3 a5h5 f3g3 h5d1,1979,al en op sp
L1YsS,r1b2r2/5p1k/p3p1p1/1p1pq2P/1n6/3B3Q/P4PP1/3R1K1R b - - 0 22,b4d3 h5g6 h7g7 h3h6,1971,ab
0SCsk,8/3k4/1p1P1p1p/5PpP/p1p1R3/2r1P3/2P1K3/8 b - - 0 45,a4a3 e2d2 a3a2 e4e7 d7d6 e7a7 c3c2 d2c2,1918,en ge
4CYFy,2k2r1r/ppp1R3/1b1p4/3P4/4Q1q1/2N2NPp/PP3P1K/4R3 b - - 1 28,g4f3 e4e6 c8b8 e7e8 f8e8 e6e8 h8e8 e1e8,1906,gr mt op
IQyoC,r6k/p1b1q1pp/4N3/2N1np2/6b1/PP1P2P1/1BR1PP1P/3QK2R w K - 0 22,e6c7 e5f3 e1f1 g4h3,1900,fe mt
53q1y,8/4r3/4Pk2/7p/5K2/4R1P1/8/8 b - - 6 84,e7e6 e3e6 f6e6 f4g5 h5h4 g5h4 e6f5 h4h5,1935,en ve
7oBt8,7k/pQp5/4p3/5r2/3q4/8/PP1KR3/R7 w - - 8 35,d2c2 f5c5 c2b3 d4c4 b3a3 c5a5,1941,en ga mt
ALb4m,2k4r/bp3pp1/p1q1p2r/2P1P3/1P1p1PP1/P2B2Pp/1Q5K/3R1R2 w - - 5 28,f1f2 c6g2 f2g2 h3g2 h2g1 h6h1 g1g2 h1h2 g2f3 h2b2,1970,ab op sp
IB2xY,rnbqk2r/p3bppp/1p1p1n2/3Np3/2B1P3/1N6/PPP2PPP/R1BQK2R b KQkq - 3 8,e8g8 d5f6 e7f6 c4d5 b8a6 d5a8,1930,ge
0LFwt,4R3/3Q3p/3p1rpk/3B4/4N2q/3P4/PPP2n2/2K5 w - - 5 35,e4f6 h4g5 c1b1 g5g1 e8e1 g1e1,1973,en ga gr mt
KI1gC,3r2k1/pp3pp1/2pqrnN1/8/3P2P1/PQ2P2P/1P3P2/2R1K2R w K - 1 20,g6f4 d6f4 b3e6 f4f3,1906,fe op
IkyXo,8/8/p1p5/1p1p4/1P1P1k2/1PP5/4K3/8 w - - 6 56,e2d3 f4f3 d3d2 f3f2,1916,en ve
77vC0,1k2r3/pp4p1/2p5/4q3/P7/5QPP/4n1BK/4R3 b - - 0 29,e2d4 f3f4 e5f4 e1e8 b8c7 g3f4,1901,al en fe op sp
FPmzw,8/1q3ppk/4r2p/2Qp4/1P6/P1RP2P1/5P1P/6K1 w - - 3 35,b4b5 e6e1 g1g2 d5d4 c5c6 d4c3 c6b7 c3c2,1924,ab en fe op
5wxv2,r4r2/1p1b3k/1b1N2p1/P4q2/1P6/2Q5/R4pPP/5R1K b - - 1 25,f5b1 a2a1 b1a1 c3a1,1979,ge
IV8AP,5rk1/pQ1R1p1p/6pb/2p5/3pN3/3P4/P1P1rPPP/4qRK1 w - - 2 22,e4c5 e1f2 f1f2 e2e1 f2f1 h6e3 g1h1 e1f1,1915,al gr mt op
EsPsr,5k2/1R6/8/3K3P/1p2N3/5r2/8/4b3 b - - 0 66,f3f5 d5e6 f5f4 e4f6 f4f6 e6f6,1998,en ve
BxOBR,r4rk1/p4ppp/4p3/2p4P/3p2Q1/4q1P1/P2N2PK/3R1R2 w - - 0 22,d2e4 f7f5 g4g5 e3e4,1904,ga
Hj28o,r1bq1k1r/pppp1Bpp/5n2/2b3N1/4PPn1/B1P5/P5PP/RN1QK2R b KQ - 2 11,c5a3 g5e6 d7e6 d1d8 f8f7 d8h8,1984,sp
GYYdU,2r3rk/p4p1p/3b2b1/1Q3pq1/2BN4/3P3P/PPP2PP1/R4RK1 w - - 1 21,d4f3 g5g2 g1g2 g6h5 f3g5 g8g5 g2h1 h5f3,1998,ab mt op
4b975,rnb5/ppp2k1p/6p1/8/2P5/2r2B2/P4PPP/1R3RK1 b - - 1 16,c3c4 f3d5 c8e6 d5b7 b8c6 b7a8,1983,al ga ge
FMQCw,2r3k1/p2Q1ppp/b4q2/8/5B2/5K2/P3r1PP/3R3R b - - 5 23,e2e7 d7c8 a6c8 d1d8 e7e8 d8e8,1914,ga gr mt op
2iV1r,8/8/5p1P/5Pp1/2k5/1pp5/8/3K4 b - - 0 65,c3c2 d1d2 c4d4 h6h7 b3b2 d2c2,1995,en ve
A40A2,3R4/5p2/6p1/2k3P1/2p5/3pK3/2rN4/8 b - - 16 55,c2c1 d2b3 c4b3 d8c8 c5b4 c8c1,1937,en op sp
K4Guv,r3r1k1/1bq3pp/p2b1p2/2p1N3/3p1B2/1Q6/PPP1RPPP/4R1K1 b - - 1 19,c5c4 e5c4 e8e2 c4d6 g8f8 e1e2,1955,ab
0d7Ee,r1b2rk1/1p3pbp/p3p1p1/4Pq2/P2R4/5N2/BB2Q1PP/7K b - - 3 25,b7b5 g2g4 f5f3 e2f3,1968,ge
C7YAb,2r1r1k1/pR1nBppp/5nq1/8/8/P1N2Q2/4RPPP/6K1 w - - 1 25,b7a7 g6b1 c3b1 c8c1 e2e1 c1e1,1913,gr mt op
11byP,5k2/3Rbpp1/7p/Pp2P3/5P2/r5P1/5B1P/6K1 w - - 0 30,d7e7 a3a1 f2e1 f8e7,1925,en fe
Ksequ,8/2k5/8/2pPp3/4P1K1/4b1p1/PP6/6R1 w - - 0 45,g4f3 e3g1 f3g3 c5c4,1956,en ve
DrFr4,r1b2rk1/ppppnppp/3n1q2/8/8/1BPQ1NB1/P1P2PPP/R4RK1 b - - 4 13,b7b6 g3h4 f6f5 h4e7,1912,sp
33Fhv,5r2/6bk/6Rp/p2B1p1P/5P2/P7/3p2Q1/q3r1BK b - - 0 37,d2d1q g6h6 g7h6 g2g6 h7h8 g6h6,1919,al mt op
A59UK,4r3/5pk1/pp3qpp/1b1pr3/1P1Q4/P1R1PBP1/5PP1/2R3K1 w - - 4 27,f3d5 e8d8 e3e4 d8d5 e4d5 e5e1 c1e1 f6d4,1986,ab op
1Nh1y,5rk1/Q1B2pp1/8/2Pq4/1r6/3p3P/P1P2PP1/5RK1 w - - 2 27,c2d3 f8a8 a7a8 d5a8,1904,en ge
5HlDn,5B1k/pQ3p1p/6p1/8/4B3/8/1q1r1bPP/5RK1 w - - 0 27,f1f2 d2d1 f2f1 b2d4 g1h1 d1f1,1942,al en fe gr mt
9fXGN,8/1p6/p2k1n1p/P2p1P2/2pP4/2P3K1/1P3N1p/8 b - - 1 45,f6e4 f2e4 d5e4 g3h2 h6h5 h2g3,1901,en ve
INbgM,2r3k1/1p3ppp/8/np6/7Q/P3qN2/2P3PP/3R3K b - - 1 32,g7g6 d1d8 c8d8 h4d8 g8g7 d8a5,1936,en ga
LBnWm,r1b1k2r/ppB2ppp/8/8/2P5/8/4nKPP/3R1R2 b kq - 1 20,e2c3 d1d8 e8e7 d8h8,1924,sp
0bmeH,r4rk1/1pb1qp2/2p1pNpp/4P3/1n1P2Q1/5N1P/5PP1/2R2RK1 b - - 1 25,g8h8 g4h4 h8g7 f6h5 g6h5 h4e7,1931,ab
6h1E7,r1bq1rk1/ppp2ppp/2n1pn2/2bp4/8/3P1NP1/PPPNPPBP/R1BQ1RK1 w - - 4 7,f1e1 c5f2 g1f2 f6g4 f2g1 g4e3 c2c4 e3d1,1916,al ge op
MQYUn,r3r1k1/p4p1p/2p3p1/1p1n2B1/1P1N4/2P1qPQ1/P4nPP/2R2R1K w - - 3 25,f1f2 e3c1 g5c1 e8e1 f2f1 e1f1,1919,ga gr mt op
Kkc2v,8/p4Qpk/1p1p4/2p2Prp/4q2P/8/P5P1/1R4RK w - - 0 32,f7b3 g5g4 b3h3 g4h4,1941,en fe
J2e2z,8/2P2k1p/5n2/pp3Rp1/3KB3/r4P2/4rP2/8 b - - 2 37,e2d2 d4e5 a3c3 f5f6 f7e7 f6c6 c3c6 e4c6,1988,en ve
8epF1,1Q6/4bkpp/4p3/4p3/K1P1P1P1/1P1n3P/3q1P2/R4R2 w - - 5 34,f1d1 d3b2 a4b5 d2b4 b5c6 b4b8,1940,en ga sp
KcF0n,2R5/5rkp/p4pp1/1PQ5/1P2q1P1/N4nNP/P2B3K/5R2 w - - 13 39,h2g2 f3h4 g2f2 e4f3 f2e1 h4g2,1932,ab mt
2Ifl2,1r1q1rk1/pbpn1ppp/1p6/4b3/3pN3/3P1B2/PPPN1PPP/R2QR1K1 w - - 8 14,g2g3 f7f5 e4c5 b6c5 f3b7 b8b7,1996,ge
DyodQ,r5k1/2R3pp/p1N1p3/3pN3/8/4n2P/r7/7K b - - 3 32,a8f8 c6e7 g8h8 e5f7 f8f7 c7c8 f7f8 c8f8,1920,en gr mt op
B0ynV,2b3k1/1r3nb1/p2p2Q1/q1pP3B/7P/2N1P3/PP4P1/2K2R2 b - - 0 25,f7e5 f1f8 g8f8 g6e8,1940,al fe mt op
BA7bK,5rk1/p1rnqpp1/1p5p/3b4/P1NP4/3BP2P/2Q2PP1/R3R1K1 w - - 1 21,e3e4 d5c4 d3c4 f8c8,1978,ve
LrWAH,2r1n3/3b1pk1/1p1p1P2/p2P2P1/4P3/1PN3K1/1P5R/8 b - - 0 34,g7g6 g3f4 e8f6 h2h6 g6g7 h6f6,1969,en sp
5MgkC,r1b2rk1/1p1q4/p2p2P1/2pPp2Q/3bpP1B/3P3R/PP5P/1R5K b - - 1 22,f8f4 h5h8 g8h8 h4f6 h8g8 h3h8,1982,ab al mt op
EMIIK,7k/5rp1/5q1p/ppp1pBbQ/4P3/PP1P1RPP/2P5/6K1 w - - 1 27,f5g4 g7g6 f3f6 f7f6 h5g5 h6g5,1987,en ge op
2mbuQ,2r2rk1/pb1n1q2/1p2p2Q/3p4/3P4/4PN2/PP3PPP/2R2RK1 w - - 3 20,f3g5 f7f2 g1h1 f2f1 c1f1 f8f1,1990,al gr mt
E9MrR,r1b1k3/pppp1pp1/3bp3/4n3/2P3nq/P3P3/1P1PBPQP/RNB1K2R w KQq - 3 11,h2h3 g4f2 g2f2 e5d3 e2d3 d6g3,1938,fe op
5cnYF,5r2/6kp/1q4p1/pR2p3/3bP3/1Q1P2PK/7P/5B2 b - - 0 32,b6c7 b5b7 c7b7 b3b7 f8f7 b7b1,1969,en fe ve
HQfO4,5rk1/1QR2pp1/p7/1p2P3/5Pq1/6P1/PP1r3P/2R3K1 w - - 3 26,c7c2 d2c2 c1c2 g4d1 g1g2 d1c2,1910,al en ga
MoG4R,5rk1/1p4b1/6Q1/2q4p/p7/2P1p1P1/PP2Nr1P/R4RK1 w - - 2 33,f1f2 e3f2 g1f1 c5d5 e2f4 d5h1 f1f2 h1a1,1956,fe sp
DZ8my,1r2r1k1/Q1p1qppp/3b4/4n3/3N4/1P5P/PBPP1PP1/RN2R1K1 w - - 3 18,b2a3 e5f3 g2f3 e7e1,1981,ab
BP8Ai,r6r/pp1k1p1p/2nb3p/1B1p4/8/2N2qPQ/PP3P1P/4R1K1 b - - 3 18,f7f5 b5e2 h8e8 e2f3 e8e1 g1g2,1978,fe ge
C44iU,7k/1p4bp/pB4p1/1qNBp3/3nPr2/P7/1P1Q2PP/3R2K1 w - - 3 31,d2b4 b5f1 d1f1 d4e2 g1h1 f4f1,1977,al gr mt op
8YXQL,8/5kp1/pp3r2/2pR4/6K1/6P1/1PP4P/8 b - - 2 38,f6f2 d5f5 f2f5 g4f5 b6b5 f5e5,1936,en ve
F93zw,r4rk1/ppp1qppp/3p4/2bb4/2n1PB2/P4P2/1PP3PP/2KRQB1R w - - 0 16,e4d5 e7f6 f1c4 f6f4 c1b1 f4c4,1932,ga
5zC89,6k1/1pp3p1/3p2Rp/3b4/1P1R4/p6P/P4r1K/5B2 w - - 1 39,h2g3 f2f1 d4d5 f1g1 g3f4 g1g6,1989,en sp
Dv0FQ,8/p1n1q1k1/1p6/4p1p1/1P1rPp2/P1N2P1Q/6P1/2R3K1 b - - 0 32,e7d7 c3d5 d7h3 c1c7,1998,ab en op
G6vC6,r2q2k1/p3p1bp/1p1p2p1/2pP3r/2n3P1/2P1BN1P/P1Q2P2/R4RK1 b - - 0 21,h5d5 c2e4 c4e3 f2e3 d5e5 f3e5,1943,ga ge
8F0D8,5rk1/5r1p/p1R1Q1p1/8/8/P7/1q3PPP/4R1K1 w - - 0 26,c6c7 b2f2 g1h1 f2e1 e6e1 f7f1 e1f1 f8f1,1916,en ga gr mt op
MSbex,2k1r2r/1pq2pp1/p1Pbp1p1/6B1/2Q4P/8/PPP2nB1/2KR3R b - - 0 21,f2d1 c6b7 c8b8 c4a6 d6f4 c1b1,1969,ve
33kgM,5k2/7p/3RP3/pp1K2P1/8/P7/1P2r3/8 b - - 4 44,e2b2 d6d8 f8e7 d8d7 e7e8 d7h7,1932,en sp
I2BHV,4r1k1/ppq5/2p3p1/8/3P3Q/6nP/PPP2RPb/2BR3K w - - 1 27,h1h2 g3f1 h2g1 c7h2 g1f1 h2h1,1915,ab mt op
CBlIu,2r1r1k1/R5bp/2p3p1/2Bppp2/1PqP4/3bPQP1/5PBP/5RK1 w - - 0 22,f1a1 d3e2 f3e2 c4e2,1947,ge
1kb6W,2r2rk1/5ppp/pp2p3/1bbp4/5N2/5QB1/PPq3PP/K2R1BNR w - - 8 20,f1b5 c5d4 f4d3 d4b2 d3b2 c2c1 d1c1 c8c1,1957,gr mt op
595jJ,8/8/5BkP/Pb1p4/1P2p2P/8/8/4K3 w - - 1 57,a5a6 g6f6 h6h7 f6g7 a6a7 b5c6,1918,en ve
4RrYY,4rr2/1bq3pk/p6p/1p6/2pP3Q/P4pPP/1P1B1P2/4RRK1 b - - 2 26,c7d6 d2b4 d6g6 b4f8,1925,sp
5NexN,r1bqr3/3n2kp/p1n3p1/1p1B4/3p4/P3QN2/1P2NPPP/R4RK1 w - - 0 21,e3d3 d7c5 d3d1 d8d5,1929,ab
LQa6H,1r6/2p2pk1/3bp1p1/R2n3p/3P4/5QPP/RPqB1PK1/8 w - - 3 32,d2g5 b8b3 f3b3 c2b3,1912,ge
9woTL,4r3/pp3k1p/5ppQ/8/3p1P2/3P1q2/PPP5/R3K2R w - - 6 29,e1d2 e8e2 d2c1 f3e3 c1b1 e2e1 h1e1 e3e1,1936,en gr mt
Cu3Fl,r3k2r/2p1npbp/p2p2p1/1p1P2q1/1P2N3/8/P1P3PP/RN1QR2K b kq - 3 18,g5d5 e4f6 g7f6 d1d5,1969,fe
9IwSa,r4rk1/2p2pp1/p1np3p/1p2p1q1/PPQ1P3/2PPPR1P/6P1/RN4K1 w - - 0 18,a4b5 a6b5 c4f7 f8f7 a1a8 c6d8,1923,ve
73Rsb,r5k1/5p2/4np1p/qp1p4/3P4/1Q1P3P/NP2RPP1/1K6 w - - 0 30,b3d5 e6f4 d5a8 a5a8,1992,en ga
2JNsL,5r2/p4PK1/1p6/3k4/8/3p4/PP3R2/8 b - - 2 44,f8f7 f2f7 d3d2 f7d7 d5e4 d7d2,1917,en sp
8bOSr,8/8/5k1p/1p2pp2/1P4PP/p2K1P2/P7/8 w - - 0 39,d3c3 e5e4 f3e4 f5g4,1963,al en
LjLFp,5rk1/5p1p/p1p2Qp1/1p2n3/4P2R/1B1r1P2/PqP1KP2/7R w - - 0 24,h4h7 d3d2 e2d2 e5c4 b3c4 b2f6,1914,ab al op
92qxS,r1b2rk1/1p3ppp/1ppP4/2b1p1q1/4N3/1Q6/PP2BPPP/3R1RK1 b - - 2 17,g5g6 e4c5 b6c5 d6d7 c8d7 d1d7,1938,ge
Kckef,r5k1/1p3p1p/3p2p1/pP1P4/P2q4/1Q3P2/4r1PP/1R3R1K w - - 2 22,b1e1 d4f2 f1f2 e2e1 f2f1 e1f1,1988,al en gr mt op
IjClo,2kr1b1r/2p1p1pp/p4n2/1p2n3/7q/2P5/PP3PBN/RNBQ1R1K w - - 3 18,g2b7 c8b7 d1d8 e5f3,1957,fe op
89GQG,1k1r4/pp5p/2p1P1p1/8/4P1P1/PP2PQ2/2p5/2Kr3R w - - 1 27,h1d1 c2d1q f3d1 d8d1 c1d1 b8c7,1912,en ve
7f3gh,8/1b3rk1/p1p2r1p/Ppp1Q3/2P4N/1P1qR2P/5PP1/6K1 b - - 1 32,d3d4 h4f5 g7h7 f5d4,1957,ga
Fcbgt,r6r/4kpp1/p2Np2p/1p1bP3/3P4/2R5/5PPP/2R2K2 b - - 3 28,a8a7 c3c7 a7c7 c1c7 e7d8 c7c8 d8d7 c8h8,1914,en sp
4HJ6l,6k1/2r2p1p/4p3/5pN1/2B2P2/1n2P3/1q3PQP/6K1 b - - 2 29,c7c4 g5e6 g8h8 g2a8 c4c8 a8c8,1913,ab en mt
3jMY7,8/3k4/2p4p/3pP3/5PPr/1NP3Kp/8/8 b - - 2 38,d7e6 b3d4 e6f7 d4f3 h3h2 f3h2 h4h2 g3h2,1980,en ge
428Of,r3r1k1/pb3p2/2p3pQ/n7/1b6/2P5/PP2qPPP/RNB2RK1 w - - 0 18,c3b4 e2f1 g1f1 b7a6 b4b5 a6b5 f1g1 e8e1,1924,al gr mt op
EkWQQ,r4rk1/pp3p2/1npq1n1p/6p1/3P2b1/1BNQ1NP1/1P3PP1/R3R1K1 b - - 6 18,g4f3 d3g6 g8h8 g6h6,1930,fe
Mg75B,6r1/8/8/8/2p3KP/kp6/4R3/4B3 w - - 2 54,g4h5 b3b2 e1b4 a3b3 e2b2 b3b2,1932,en ve
04W0F,3r2k1/1Q5p/8/1pP2pq1/1Pb2R1R/P4PPK/4r3/8 b - - 4 42,d8d2 b7h7 g8f8 f4f5 f8e8 f5g5,1916,ga
Ig2Cx,6k1/p4p1p/2Q3p1/1p2K3/5Pb1/3R2P1/1P6/4q3 w - - 8 34,c6e4 e1e4 e5e4 g4f5 e4d4 f5d3,1932,al en sp
JbetL,3Q3r/1pp1NB1p/3p2p1/6qk/4P3/5Pnb/PPP2R1P/R5K1 w - - 0 23,d8h8 g3e4 f2g2 g5g2,1981,ab mt
6N5N4,8/4p3/5kpR/5p1p/8/5KPP/8/8 w - - 2 45,f3f4 e7e5 f4e3 f6g7 h6h8 g7h8,1944,en ge
BAnZE,2kr4/pp2Q3/4pBp1/8/4qP1K/5R1P/PPp5/6r1 b - - 2 32,e4d5 f3c3 c8b8 e7c7 b8a8 c7c8 d8c8 c3c8,1914,en gr mt op
5o9y5,3r4/pp3kp1/2p5/3n1b2/4NP2/1Q4p1/PPPB2Pq/R2K1R2 w - - 10 23,b3f3 f5g4 f3g4 d5e3 d1e2 e3g4,1958,al fe op
0MdSE,5r2/2r2qkp/3p2p1/3P4/1P6/P2bR3/3Q2PP/4R1K1 w - - 0 33,d2d3 f7f2 g1h1 c7c2 d3d4 g7g8,1918,en ve
2CnJk,8/8/p2KP1k1/1p1P4/5n2/7p/PP6/8 b - - 0 46,g6f6 e6e7 h3h2 e7e8q h2h1q e8e5 f6g6 e5f4,1914,en ga
656oj,3q1k1r/2p3pp/8/3n4/1r6/Q1b3B1/P4PPP/R2R2K1 b - - 1 21,c7c5 a3c3 d5c3 d1d8 f8f7 d8h8,1915,sp
7OIb4,3rr1k1/p4ppp/2pq1n2/1p6/3PN3/3Q3P/PP3PP1/2R1R1K1 b - - 0 18,d6d4 d3d4 d8d4 e4f6 g7f6 e1e8,1964,ab
78aCk,2kr2r1/pp6/2b1q3/2PpB2Q/P2Pp1p1/7P/5PP1/R4RK1 w - - 0 24,h3h4 c6e8 h5h7 d8d7 h7g8 e6g8,1932,ge
95pof,8/1pR4p/p4rpk/6b1/3Pp3/q3P3/4Q1PP/4R1K1 w - - 4 30,e2g4 a3e3 e1e3 g5e3 g1h1 f6f1,1976,en gr mt op
J2WH4,r6k/pp1bb1rp/q2Npp2/2Pp3Q/PP6/6RR/2P2PPP/6K1 b - - 13 26,a6a4 h5h7 g7h7 d6f7,1948,fe mt op
CNdSl,8/8/p1pk1p2/5P1p/1P1KP3/6P1/8/8 w - - 0 33,d4e3 c6c5 b4c5 d6c5 e4e5 f6e5 e3e4 c5d6,1995,en ve
FjB2b,4kr2/2q2bQ1/3p4/4pN2/1p2P1P1/p2R1P2/PPr5/1K5R w - - 0 30,b2b3 c2b2 b1a1 b2a2 a1a2 c7c2 a2a1 c2b2,1909,al ga mt op
EvaQe,8/2Q5/4k2p/p3p3/P2pP3/1KPn1P2/3q4/R7 w - - 16 38,c3d4 d2b2 b3c4 b2c2 c4b5 c2c7,1907,en ga sp
EQyci,r1b2rk1/pp3ppp/3b4/3pN3/1P1B3q/P3P1nP/2P2P2/R2QKBR1 b Q - 1 14,g3e4 g1g7 g8g7 e5f3,1939,ab op
8TBxR,r3k2r/pp2nppp/2n5/3pP3/5P2/1QP1N3/P5PP/qN3R1K b kq - 1 15,d5d4 e3c2 a1c3 b1c3,1958,ge
7UA5d,6k1/R2q2pp/8/1p2pNQ1/3p2P1/2n4P/7K/8 b - - 0 41,d7a7 f5h6 g8h8 g5d8,1983,en fe gr mt
3eGvf,1k6/1p6/p7/Pr4R1/7p/5K1P/6P1/8 w - - 2 44,f3g4 b5g5 g4g5 b7b5 a5b6 a6a5,1947,en ve
7acoi,8/8/2Nk4/1p3Qp1/4Pp2/rqPP3P/8/2K2R2 w - - 7 40,f5d5 b3d5 e4d5 a3a1 c1c2 a1f1,1972,en sp
DA5px,8/6k1/3p4/P1p1q1pp/5p2/1P3Q1P/5R1K/8 w - - 0 39,f3h5 f4f3 h2g1 e5e1 f2f1 e1g3 g1h1 g3g2,1914,ab en mt
Eo7Rx,rn2k2r/ppp1nppp/1b1p4/4P3/3P2b1/4BNP1/PPPKQ1BP/RN5q b kq - 3 10,g4f3 g2f3 h1f3 e2f3,1966,ge
GgY1Z,r4r1k/pp4pp/2n5/3Q1bN1/2P5/PP5P/1q4P1/4R2K b - - 5 24,a8d8 g5f7 f8f7 d5d8 c6d8 e1e8 f7f8 e8f8,1936,al ga gr mt op
C9HjN,3r1bk1/pp3ppp/q2p3B/2p2P2/4r3/6QP/PP4P1/3R1RK1 b - - 0 22,d6d5 h6g7 f8g7 f5f6 a6f6 f1f6,1986,fe op
478US,4r1k1/1p3pbp/p2Q1np1/4pq2/2P1n3/1P2P1P1/PB3PBP/3RR1K1 w - - 1 21,d6d3 f5f2 g1h1 f2e1 d1e1 e4f2 h1g1 f2d3,2073,ga op
6vcyP,2kB4/1b1pbp1n/p1q1p3/1p2PPp1/8/PNN1Q3/1PP2RrP/3R3K w - - 0 24,b3a5 g2g1 h1g1 c6h1,2069,ab al mt op
0thay,8/1pB5/p7/P2p1p2/1k1P4/1P2P1n1/2K5/8 b - - 3 65,g3f1 c2d3 b4b5 d3e2,2081,en
9GP6q,8/pp2b3/2k5/3p1K2/PP1Pp3/2B1P3/8/8 b - - 0 35,e7h4 b4b5 c6d6 c3b4 d6d7 f5e5 h4f2 b4d2,2098,en ve
JG2XJ,rn3rk1/pp2bppp/2p1p3/8/2BPN3/4BQ2/PPP4q/2K2R2 b - - 5 16,b8d7 e3f4 h2h4 f1h1 h4h1 f3h1,2039,ge
0cUaM,8/5k2/R1P3p1/5p1p/8/3K4/5b2/8 b - - 0 41,f2g3 c6c7 g3c7 a6a7 f7f6 a7c7,2059,en fe
FAC42,3q4/6kp/Q7/8/P3b3/4bP2/2P4P/R4K2 w - - 0 33,f3e4 d8f8 f1e2 f8f2 e2d3 f2d2 d3c4 d2e2 c4b3 e2a6,2039,en sp
CpjpE,6k1/p4Rpp/4B3/8/P2r2P1/1P6/4b1KP/2r5 b - - 2 29,e2g4 f7f5 g8h8 f5f8,2017,ab en gr mt
HqfyJ,r6r/p2b1p1P/1p1Npk2/2p5/3p4/3B3R/PPP1KP2/8 b - - 2 27,a8d8 h3f3 f6e7 d6f7 d7c6 f3f4,2070,en ga
M7ypp,2kr1bnr/pp4pp/2p2pb1/4q3/6P1/1Q2B2P/PP1NPPB1/R3K2R w KQ - 0 15,e3a7 d8d2 e1d2 e5a5,2010,al op
Ll4Wg,8/8/1p6/p1pp1k2/P6p/1PPP1K1P/8/8 b - - 3 43,d5d4 c3c4 f5g5 f3e4 g5f6 e4f4,2092,en ve
2EhFJ,4rrk1/pppb2bB/8/4p3/5Bpq/2P1Q1N1/PP4P1/R4RK1 b - - 0 29,g8h7 f4g5 h4g3 e3g3,2068,ge
F72BC,r1br2k1/1p6/p1n1pn1p/q1p3p1/P1B1P3/1PN2NQ1/2P2PPP/R3K2R w KQ - 3 16,f3e5 f6e4 e5c6 b7c6,2057,fe
Emji6,6k1/7p/2Np2p1/1RpP1p2/r1Pb4/3Q1PP1/7r/5K2 w - - 0 35,c6d4 a4a1 b5b1 a1b1 d3b1 h2h1 f1e2 h1b1,2013,en sp
CpeDk,r3kb1r/ppp2ppp/2Nq4/1B1n4/8/3P4/PPP2PPP/RNBbR1K1 b kq - 0 9,e8d7 c6b8 d7c8 e1e8 d6d8 b5d7 c8b8 e8d8,2057,ab fe gr mt
Dfh95,5rk1/2R1bppp/2p5/8/1p6/1R2B3/rP3PPP/6K1 w - - 0 26,c7c6 a2a1 c6c1 a1c1 e3c1 f8d8 g2g3 d8d1 g1g2 d1c1,2053,en ga
CbUXn,8/7p/5k1p/p2P4/rpR1K3/P1P5/1P4PP/8 w - - 1 36,e4f4 b4a3 c4a4 a3b2,2006,al en op
KsDjK,8/2k5/8/p1p5/1p4KP/P1P5/8/8 w - - 0 50,c3b4 c5b4 a3b4 a5a4,2078,en ve
KaJhJ,r4rk1/p1p2pb1/1q1p2pB/3Pn2p/1p5P/5P2/PPPQBP2/1K4RR b - - 3 17,b6f2 h6e3 e5f3 d2d3 f3e5 e3f2,2099,ge
MAAyL,5N2/2p2b2/3k1Q1p/p2P2p1/1p2P3/6PK/4q2P/8 b - - 13 44,d6c5 f8d7 c5c4 f6a6 c4c3 a6e2,2080,en sp
2dFP5,3r1rk1/4n1pp/p3pq2/QbPpN3/3P4/P7/1B3PPP/2R1R1K1 w - - 0 24,a3a4 f6f2 g1h1 b5f1 e1f1 f2f1 c1f1 f8f1,2021,ga gr mt
5TlHw,r2qk2r/pbpnnppp/1p2p3/4P3/8/2PB1N2/P1P2PPP/R1BQR1K1 b kq - 2 10,e8g8 d3h7 g8h7 f3g5 h7g6 d1g4,2043,al op
8QHhv,r5k1/ppp3pp/3b1r2/8/4Pp2/2P3Pq/PPQ1BP1P/R1B2RK1 w - - 0 17,c2d3 f6h6 d3d5 g8h8 d5h5 h6h5,2008,ve
Hz0Eq,1r3r1k/6pp/5p2/2p5/8/q1B2Q1P/2P3P1/4RK2 b - - 3 26,b8e8 e1a1 a3a1 c3a1,2068,en ge
3svZ9,5r1k/1b4pp/p4r2/1pp4q/8/4BN2/PPP2QB1/4RR1K w - - 8 27,f2h4 h5h4 f3h4 f6f1 e1f1 f8f1,2099,fe
IClnu,8/2pk4/2p2QP1/2rb4/8/3P4/r1B5/3K2R1 w - - 1 39,f6f2 a2a1 d1d2 c5c2 d2c2 a1a2 c2d1 a2f2,2097,al en op sp
73Qb2,1r1qn1r1/pb1p1pk1/1pn1p1p1/2p1P3/5PpP/2NP1B2/PPPQN3/R3K2R w KQ - 0 16,f3g4 c6e5 f4e5 b7h1,2006,ab
4GObH,4r1k1/5R1p/4nQp1/p1p1p3/q2pP1P1/3P3P/1rP3B1/5RK1 b - - 5 32,a4c2 f7g7 e6g7 f6f7 g8h8 f7f8 e8f8 f1f8,2025,gr mt op
1LjNS,5k2/pp1R2p1/3p3p/2b1p3/4q3/7P/PPPQ2P1/7K w - - 2 24,c2c3 e4b1 h1h2 c5g1 h2g3 b1g6 g3f3 g6f5 f3e2 f5d7,2047,en ga
9V9nU,8/8/pp6/4k2p/1PP1p3/2P1K2P/8/8 w - - 0 37,h3h4 a6a5 c4c5 a5a4 c5b6 e5d6,2043,en ve
BuekK,2kr3r/p1p2pp1/1p6/nPb1P2p/Q4Pq1/P1Np1NP1/5PKP/R2R4 w - - 2 19,f3g5 d8d4 a4d4 c5d4,2097,ge
ILIJN,3q3k/2p3p1/2p1P2p/1r6/5Q2/1P5P/PB4P1/3r1R1K b - - 0 38,b5b4 f4h6 h8g8 h6g7,2094,en fe mt
0BNWh,1rb1Q3/pp1p1Npk/4p3/2P2p2/1P6/P6P/4qPPK/8 b - - 3 28,e2f2 e8h8 h7g6 f7e5 g6f6 e5g4 f5g4 h8f8 f6e5 f8f2,2056,en op sp
DOkDp,2kr3r/1ppb1pp1/1p1p1n1P/3P2Q1/4q1pR/2P1N3/PP3PP1/2K4R b - - 6 24,f6h7 h6g7 h7g5 h4h8,2032,ab op
5U4ZT,6k1/5pp1/2Q2b1p/2N5/N2P1q2/1P6/P3rPPP/R5K1 w - - 1 28,a1f1 f4f2 f1f2 e2e1 f2f1 f6d4 g1h1 e1f1,2057,al gr mt op
43lYt,r5k1/6pp/2p2p2/1BBbb3/6PP/5P2/2P2K2/3R4 b - - 0 34,d5f3 b5c4 f3d5 d1d5 c6d5 c4d5 g8h8 d5a8,2015,en ga
GLBoD,8/8/2k2b2/3p4/3P2p1/3K4/3B2P1/8 w - - 26 68,d3e3 f6g5 e3d3 g5d2 d3d2 c6b5 d2c3 b5a4,2031,en ve
LQ36h,r1bqkb1r/3n1ppp/p3p3/2ppP3/Q7/P1N2N2/1PPB1PPP/R3K2R b KQkq - 1 11,f8e7 c3d5 e6d5 d2a5 d8a5 a4a5,2060,ge op
MJTvC,5r1k/6bp/8/p1pBpP2/2P4q/P2r3P/6Q1/4RRK1 w - - 1 30,f5f6 d3g3 f6g7 h8g7 e1e2 f8f1 g1f1 g3g2,2041,fe op
4gR0M,2r4k/5Qbp/p3p1p1/1p1qN3/3P2P1/1P5P/P1r2P2/R3R1K1 w - - 1 23,f7d7 d5d7 e5d7 g7d4,2052,sp
JAFil,8/p7/7p/4Q1Pk/2P1Ppq1/3P4/8/5RK1 w - - 1 34,g1f2 g4g3 f2e2 f4f3 f1f3 g3e5,2029,ab en
2ufXl,5rk1/p5pp/4p3/2P1P3/2qp1B2/1Rn5/PQ4PP/4R1K1 w - - 1 28,f4d2 c4f1 e1f1 c3e2 g1h1 f8f1,2064,al gr mt op
9JjR7,r7/p4k1Q/1p4n1/2bprNq1/8/1P3P2/P5PP/R4R1K b - - 0 27,f7f6 h7g7 f6e6 f3f4 g5f5 f4e5,2071,ga
GhGXV,r4r2/pp3p1k/1q3n2/6Q1/3PpR2/1B6/PP4PP/6K1 b - - 4 28,b6d4 g1h1 h7h8 f4f6 d4f6 g5f6,2031,ve
HQakb,3q1rk1/2pb1pp1/4p3/Q1Nr3p/7P/8/PP2PPP1/R3KB1R w KQ - 0 18,b2b4 d8f6 a1c1 f6b2 c5d3 d5d3 e2d3 b2c1,2071,ge
7PdJv,r5rk/ppp2Rbp/3pP3/8/1P4Q1/6NP/P5P1/2q2B1K b - - 0 31,a8f8 g4g7 g8g7 f7f8 g7g8 e6e7,2043,al fe
0CxzB,6k1/1pqbr1bp/2pN2p1/p1Ppn3/3B4/PPQ5/4B1PP/5R1K b - - 0 27,b7b6 c5b6 c7d6 d4c5 d6b8 c5e7,2085,op sp
3RzIP,6k1/5pp1/2N4p/1p2P1b1/2bP4/5P2/2r3PP/1R2B1K1 w - - 4 39,e1f2 c4a2 b1a1 c2c6 a1a2 c6c1,2009,ab en
Fvahf,4Q3/kp4p1/p1p5/6Pn/6RP/3q1P2/PP1r4/K1R5 w - - 2 36,e8h5 d3c2 c1c2 d2d1 c2c1 d1c1,2017,en gr mt op
5uu5t,8/pp6/2p2r1p/3pQ1k1/1P1Pn3/2P3PP/P3qP2/R5K1 b - - 2 34,f6f5 e5g7 g5h5 g3g4 h5h4 g7h6 f5h5 h6h5,2043,al en ga mt
MAgmq,r1b2q2/pp2n3/2k1p1Q1/2p5/2Bb4/N2P4/PPP3PP/R1B4K w - - 3 19,c4b5 c6b6 c1h6 e7g6,2034,ve
5XI7o,r5k1/p1qn2b1/5pQn/1p1R1PpB/2p5/4B3/1P4PP/R5K1 w - - 1 24,a1d1 d7f8 g6h6 g7h6,2048,ge
9zZxA,r6r/ppp1kp1p/4p1p1/8/2Bq4/3PRb2/P1PQ2PP/1R4K1 b - - 3 20,f3d5 c2c3 d4c5 b1b5 c5c6 b5d5,2064,fe
1xmh0,2r5/8/3p2B1/7P/8/2k2PK1/6P1/8 w - - 1 49,h5h6 c8g8 g3g4 g8g6 g4h5 g6g2,2027,en fe sp
6Zk60,r4rk1/p3bppp/2p1pn2/2Pp2B1/3P4/2N2Q2/Pq3PPP/RR4K1 b - - 1 14,b2a3 c3d5 f6d5 f3a3,2051,ab
7vYoE,2r3k1/6pp/pp2Q3/2q2P2/7P/2r1R3/2P3P1/4R1K1 b - - 0 29,g8h8 e6c8 c5c8 e3e8 c8e8 e1e8,2054,en gr mt op
F4VHg,1rr2k2/5p2/5q2/1p2N3/1p1pQ1P1/2p5/b1B2P2/6K1 b - - 1 45,b4b3 e5d7 f8g8 e4h7,2066,ga mt
LITZH,8/2kq4/1p6/3Q4/5K2/8/8/8 w - - 0 67,d5d7 c7d7 f4e3 d7c6 e3d2 c6b5,2071,en ve
DFPUq,r3k2r/ppp1Bpp1/2p4p/3bPn2/8/5N2/PPPN1PPP/R2R2K1 b - - 0 14,e8e7 g2g4 g7g6 g4f5,2022,ge
E4lcj,1r1q1r2/pbp2pk1/4pn2/2p3B1/2pP1Q2/P3P1P1/1P3P1P/R4RK1 b - - 1 17,c5d4 g5h6 g7h8 h6f8,2091,sp
HWpWk,Nnb3k1/pp3ppp/8/8/3qn3/5Q2/PPP2bPP/R2K1B1R w - - 5 18,f1d3 c8g4 f3g4 e4c3 b2c3 d4g4,2016,ab fe op
FnGc8,7k/ppp3pp/2p5/2N1P3/3q1rb1/1Q1P4/PPP3PP/R3K2R w KQ - 0 17,e1d2 f4f2 d2c1 d4f4 c1b1 f2f1 h1f1 f4f1,2000,gr mt
JSGfX,4r2k/pp1n2pp/2p1p2r/2P2p2/3P2q1/1B2QN2/PP2K3/R3R3 w - - 5 26,e1h1 h6h1 a1h1 g4g2 e3f2 g2h1,2006,al ga
0KGil,8/8/1b6/1P4p1/P3pkP1/8/2K5/7B w - - 10 58,c2b3 e4e3 b3c2 f4g3 c2d3 g3f2,2080,en ve
A3Lcx,6B1/4k2p/3n2p1/5p2/5P1P/5K2/8/8 w - - 0 51,g8h7 e7f7 f3e3 f7g7 h7g8 g7g8,2030,en ge
8yAdj,2kr3r/ppp2p2/5Qp1/6Bp/2P1P1b1/2P3bP/PP1Nq1P1/R5KR b - - 1 18,d8d2 f6h8 c8d7 h8d8 d7c6 d8d2 e2d2 g5d2,2053,sp
Lwfq1,2kr3r/ppp1qppp/2nb1n2/6B1/6b1/2N1PN2/PPP1BPPP/R2QK2R w KQ - 5 9,c3d5 d6b4 c2c3 d8d5 d1d5 f6d5 g5e7 b4e7,2074,ab
2GNyR,1R6/2p2p2/p5b1/kp1Q4/1qB5/3P4/PPP2r2/2K3R1 w - - 5 39,c4b3 b4f4 c1b1 f2f1 g1f1 f4f1,2029,gr mt
Fy1j2,r1b5/1p1p1kpp/3Bp3/p4n2/1PB3nq/P2Q4/5PP1/3RR1K1 w - - 11 27,d3h3 h4f2 g1h1 f2e1 d1e1 g4f2 h1h2 f2h3,2006,ga op
CpjZq,4r2k/p5p1/1pp4p/3n1Bq1/3P4/P2Q3P/1P3PP1/2R3K1 w - - 0 25,c1c6 e8e1 g1h2 g5f4 d3g3 f4f5,2009,al en
0RLEm,8/8/2k1p3/1R3p2/3P4/8/6K1/8 w - - 1 51,g2f3 c6b5 f3f4 b5c4 f4e5 f5f4,2004,en ve
99GV9,8/N4ppp/3kp3/8/1p1PP3/P4PP1/rn5P/2R2K2 b - - 4 34,b4a3 a7b5 d6e7 b5c3 b2d3 c3a2 d3c1 a2c1,2067,en ge
121Xk,k2r4/1Rp2p2/2Pb1p2/q7/P6p/8/5PPP/1Q4K1 b - - 9 35,h4h3 b7b5 a5a7 b5a5,2032,en fe
G6lER,r3qrk1/pb1n1ppp/1bNp1n2/1p4B1/1P2P3/P1N4P/2P1BPP1/R2Q1RK1 w - - 3 13,d1d6 b7c6 d6c6 a8c8 c6b5 c8c3,2002,sp
FruDP,3r4/1b3pk1/1p4p1/p1pqNn2/P2P2N1/2P2P2/1P1Q2PP/4R1K1 w - - 0 28,g4e3 d5e5 d4e5 d8d2 e3f5 g6f5,2009,ab
FKhCD,4Rbk1/pp3ppp/2n5/3N4/8/6PK/r6P/3R4 b - - 1 25,a2a5 d5e7 c6e7 e8f8 g8f8 d1d8,2038,al en gr mt op
9AB7U,3r1rk1/ppp3pp/4q3/2n1p3/2P5/5N2/PPQ2PPP/R4RK1 b - - 3 17,c5d7 c2h7 g8h7 f3g5 h7g6 g5e6,2026,al ga op
GoHcD,rq3k1r/p7/2Q1p1b1/3p4/3P2n1/4P2P/PP3PP1/R3K2R b KQ - 0 22,b8b2 c6a8 f8g7 a8a7 g7f6 e1g1,2012,ve
5pBgX,r1b1k2r/p4pp1/2pp4/4p2p/2B1P1n1/2N1PQ1P/PPP2qP1/R3R2K b kq - 1 14,c8e6 c4e6 f7e6 f3f2 g4f2 h1g1 f2h3 g2h3,2003,ge
Dbpdh,4r1k1/pp3ppp/1q6/2Q5/8/2b1B2P/PP3PP1/3R2K1 b - - 0 21,b6b2 c5e7 b2b5 d1d8,2084,en fe
Jn1ZR,5rk1/p1q2ppp/8/8/1P6/P2Q1NnP/2P3P1/4R1K1 w - - 1 32,f3h2 c7b6 d3e3 f8e8 e3b6 e8e1 g1f2 e1e2 f2g3 a7b6,2088,en fe op sp
1lxYl,5rk1/ppp3pp/4P1n1/1P5q/2PQ4/P1R5/1B3P2/4K3 b - - 0 28,g6f4 d4g7 g8g7 c3g3 g7h6 b2g7,2021,ab al en mt op
8W488,5rk1/1R3Rpp/8/1B2p3/P2bP3/r5P1/5P1P/6K1 b - - 0 34,f8f7 b7b8 f7f8 b5c4 g8h8 b8f8,2005,al en gr mt
2joUL,r4nk1/pb4pp/2N1p3/2q5/3N4/5Q2/P5PP/4R2K b - - 2 23,e6e5 f3b3 g8h8 b3b7,2047,ga
EZoWP,8/8/p3p3/1pK1Pk2/8/1P6/P7/8 w - - 4 55,c5d6 b5b4 d6c5 f5e5 c5b4 e5d4,2056,en ve
2eAz3,r3k1r1/1p2np1p/p1pp1Bp1/2b5/2q1P3/P1N2PRP/1PQ2P2/R3K3 b Qq - 3 18,d6d5 b2b3 c4d4 f6d4,2052,ge
HVPi0,1k5r/pp6/2p4q/P2P4/2P1B3/4R1P1/5PQr/5RK1 w - - 1 38,d5c6 h2g2 g1g2 h6h3 g2f3 h3f1,2020,al sp
Albmj,1r1qnrk1/p3pp1p/b5p1/2pp1PN1/3bP1PQ/3P3P/P3B3/2B2R1K b - - 3 20,e8f6 f5g6 f7g6 f1f6 h7h5 f6g6,2052,ab
CZMg2,1k5r/pp4Qp/3r1p2/1b1q4/5B2/7P/PP3PP1/2R3K1 b - - 0 25,h8g8 g7c7 b8a8 c7c8 g8c8 c1c8,2039,gr mt op
DgXWS,5rk1/4ppbp/rq4p1/p1pn4/P7/1P3P2/2P1N1PP/1RBQ1R1K w - - 0 16,e2f4 d5c3 f4d5 c3d1 d5b6 d1c3,2031,ga
KdwBn,r3r1kb/pp2pp1p/1qbp2pB/2p5/P3P1n1/1PNP1N2/2PQ1PPP/4RRK1 w - - 5 14,h2h3 h8c3 d2c3 g4h6 c3d2 g8g7,2027,ve
AgEY5,2kr1br1/1p1q1p2/p2p4/2pQ4/4P1pp/7P/PPP2PPB/3RR1K1 w - - 1 19,e4e5 g4g3 f2g3 h4g3 h2g3 g8g3,2022,ge
FuuMw,r5r1/p4p1k/2p1pPp1/3p2Qp/P2P2P1/4PR2/4q2P/5RK1 b - - 4 26,a8b8 f3h3 e2g4 g5g4,2028,en fe
FD2ck,2r1k3/p4p2/1p2prp1/P2p4/1R6/2P4R/1P4KP/8 b - - 0 32,b6a5 b4b7 e8f8 h3h8 f8g7 h8c8,2091,en sp
1QUY4,r1r3k1/2bNq1pp/p3p3/2p2p2/2Q2P2/1R2P1P1/PP4P1/2R3K1 w - - 3 27,d7c5 c7d6 b3b7 c8c5 b7e7 c5c4,2087,ab
6hv5P,1r5k/1P4pp/2q4b/p3Q3/P2p1P1P/4p1PK/8/1R6 b - - 5 44,b8b7 e5b8 b7b8 b1b8 c6c8 b8c8,2002,en gr mt op
3fMaS,3qrbk1/p4ppp/1p6/5N2/4nP2/2BpPQR1/r2P2PP/1R4K1 b - - 3 23,e4g3 f5h6 g8h8 h6f7 h8g8 f7d8,2022,al ga
DB6Uy,8/2N3kp/4n1p1/Pp6/1P2B3/6P1/1r5P/6K1 b - - 2 45,b2b4 c7e6 g7f6 e6c5,2017,en ve
DwPhp,r1bq1rk1/ppp2pp1/2np3p/8/3Pn3/P1PB1N1P/5PP1/R1BQ1RK1 b - - 1 12,e4c3 d1b3 c8e6 b3c3,2001,ge
AaA7P,r4rk1/pp1q1ppp/8/2Q1P2n/8/2N2N1b/PPP2PP1/R4RK1 w - - 0 16,a1d1 d7g4 f3e1 h3g2 e1g2 h5f4 c5d5 f4d5,2028,fe op
B4X0o,rnb5/4pkbp/p4np1/1pp1q3/8/P1NP4/1PP3PP/R1BQ1R1K b - - 0 14,f7g8 d1f3 a8a7 c1f4 e5f5 f4b8,2009,sp
FsLLC,6Q1/ppk5/1qb1p1p1/2pnb3/P2pN1P1/2PP4/1PB3K1/R1B5 w - - 4 26,g8e6 d5f4 c1f4 c6e4 d3e4 b6e6 f4e5 e6e5,2069,ab ga
9hGGz,R4rk1/5ppp/2B1p3/1Q6/2n5/6PP/5q2/7K b - - 1 31,c4e3 a8f8 g8f8 b5b4 f8g8 b4b8,2040,al en gr mt
4euk6,5k2/N2K4/1P2P3/7p/5n1b/7P/8/8 b - - 0 48,f4e6 d7e6 h4f2 a7c8,2031,en ve
GKPze,2bq1rk1/p1r1bp1p/5np1/2pp4/1n5Q/1PN1PN2/PB2BPPP/2RR2K1 w - - 8 19,h2h3 f6h5 h4h5 g6h5,2040,ge
GMRkw,3r2k1/1bq2p1p/p3pQp1/np4NP/6P1/2P5/P1P5/1K3B1R b - - 4 24,b7h1 h5h6 d8d1 b1b2 g8f8 g5e6,2075,fe
EPV36,r4rk1/ppp2pp1/2p1bq2/2b1p3/4P3/3Q3p/PPPPNP1N/R1B1R1K1 w - - 4 17,e1f1 e6c4 d3g3 c4e2,2024,sp
1iLYj,6rk/pbq2p1p/3ppPr1/2p1n3/2P1N2R/8/PPQ1B1PP/5R1K b - - 1 25,g6g2 h4h7 h8h7 e4g5 h7h6 c2h7 h6g5 h7h5,2040,ab al ga mt op
8lrpb,8/5Qpk/7p/PP2q3/8/5P2/3r2PP/3R2K1 w - - 1 40,d1c1 e5d4 g1h1 d2d1 c1d1 d4d1,2073,en gr mt
AVeUF,3R4/2r4k/1n1Qp1pp/4P3/ppq5/5P2/2P3P1/B5K1 b - - 1 42,c4c5 a1d4 c5d6 e5d6,2013,en ve
J2kgd,8/6R1/1p2kp2/pr5p/8/4N1P1/1P3PK1/8 w - - 0 44,g7g6 e6f7 g6h6 f7g7 h6h5 b5h5,2078,en ge
87CeK,6R1/8/2N1pp2/3p3p/3P3k/2P1b3/6R1/5r1K w - - 3 40,h1h2 e3f4 g8g3 f1f3,2083,en fe
HNiTl,6k1/pb4pp/1p2p3/2p1Br2/5pr1/P1PP1N1q/1P1R1QP1/1B3RK1 w - - 2 29,d3d4 f5h5 f2e2 h3h1 g1f2 g4g2 f2e1 g2e2,2085,fe sp
7VzSY,1k1r4/8/p1b4p/1p3pr1/3p4/Q7/P1P2PPP/4RRK1 w - - 0 30,a3a6 g5g2 g1h1 g2g1 h1g1 d8g8,2021,ab al en mt op
6vieB,1r2q1k1/5ppp/3Q4/4p3/8/6P1/P1r4P/3R2K1 b - - 0 33,e8c6 d6b8 c6c8 d1d8 c8d8 b8d8,2008,en ga gr mt
Ix7u0,8/1p2k3/p3P3/2pP1K2/2Pb2PB/1r6/8/8 b - - 1 53,e7e8 d5d6 b3f3 f5g6 d4f6 h4f6,2097,en ve
7yHty,r1bqkb1r/pppn1ppp/3p3n/6N1/2BpP3/8/PPP2PPP/RNBQ1RK1 b kq - 3 6,f8e7 c4f7 h6f7 g5e6 d7f6 e6d8,2022,ge op
1wItS,r4n2/pbp1bkpp/1p2pn2/3q4/3P4/2PB1P2/PP2Q1PP/R1B2RK1 b - - 0 14,a8e8 d3e4 d5d7 e4b7,2024,sp
IIkTe,8/4bp1p/2k1p2p/2NpP3/Pr1P4/8/5PPP/2R3K1 b - - 8 31,b4d4 c5b3 d4c4 b3a5 c6c5 a5c4,2081,ab en fe ga
52F1l,6k1/3n1ppp/1p1n2q1/p2QN3/8/6P1/PBr2PKP/3R4 b - - 3 25,d7e5 d5a8 c2c8 a8c8 d6c8 d1d8,2082,gr mt op
7nWii,4rr2/p6k/4Q1p1/7p/2BP3P/1P2Pq2/R4P2/4K3 w - - 3 24,a2a7 h7h6 a7f7 f3h1 e1d2 e8e6,2086,en ve
7tgzG,r1bk3r/pp1pbpp1/2n1pq1p/1Np5/2B1P3/3P1N2/PPP2PPP/R2Q1RK1 b - - 5 9,f6b2 c2c3 a7a6 a1b1 b2b1 d1b1,2072,ge
BtdXk,r1b2rk1/pp5p/6B1/4p3/7Q/2P3RP/1P3qPK/8 b - - 0 34,h7g6 g3g6 g8f7 h4f2 f7g6 f2f8,2013,ab en sp
D42gO,6k1/pQ3pp1/1bN2q1p/8/8/4P3/PP1r1PPP/5RK1 w - - 3 22,c6a7 f6f2 f1f2 d2d1 f2f1 b6e3 g1h1 d1f1,2073,al en gr mt op
CUuHi,3q1rk1/p1p2ppp/3bp3/7r/2PPQ2n/1P3N2/P2B1PPP/R4RK1 w - - 3 17,f3h4 d6h2 g1h2 h5h4 e4h4 d8h4,2069,al ga
MsKUL,1kr4r/5p2/Pp2P3/1P5p/3P2p1/3B4/4KP2/R1b5 b - - 0 30,f7e6 a6a7 b8c7 a1c1 c7b7 c1a1,2043,en ve
5tLoU,r1b1k2r/ppQnbppp/2p2n2/8/N4B2/5N2/PPP2qPP/2KR1B1R b kq - 3 11,e8g8 d1d2 f6d5 d2f2 d5c7 f4c7,2051,ge
HWHtQ,r2q1rk1/pppn1ppp/8/5Nb1/4p1R1/1P2P2P/PBPP4/R2QK3 b Q - 1 16,g5f6 g4g7 f6g7 d1g4,2019,fe op
HmEVT,6r1/ppq5/3p1knQ/2pPrpR1/2P5/8/PP3P2/R6K b - - 0 30,f6f7 a1g1 g8h8 h6h8 g6h8 g5g7 f7f6 g7c7,2086,op sp
9HMiF,2qr1rk1/1p1np2p/4N1p1/p7/P1Pp3N/1P4Q1/6PP/1R4K1 b - - 0 28,c8c6 h4g6 c6e6 g6f4 g8f7 f4e6,2057,ab op
4ezdy,r6k/pp2b1pp/6r1/2PQ4/1P6/6qP/P5P1/3R1RK1 b - - 2 26,e7f6 d5d8 a8d8 d1d8 f6d8 f1f8,2073,gr mt op
KCGgT,r1b2q1k/ppp5/2n1p1Q1/8/3bN3/2P3P1/PP4KP/RN6 b - - 2 21,d4g7 e4g5 f8f5 g5f7 h8g8 f7h6 g8f8 h6f5,2040,ga
HRBov,8/pp1kr3/2p5/r2b4/6Q1/1PK5/8/3R4 b - - 1 58,d7c7 g4b4 e7e3 c3d2 e3e8 b4a5,2048,en ga ve
JhiRR,r2qr1k1/1pp2ppp/p4n2/4N1B1/Q2b4/7P/PP3PP1/RN2R1K1 w - - 1 16,e5d3 e8e1 d3e1 d4b2 a4c2 b2a1,2070,ge
EzcwN,8/8/R7/4P1p1/3P1pk1/4p3/2r2PK1/4B3 w - - 2 49,e5e6 f4f3 g2g1 c2c1 f2e3 c1e1 g1f2 e1e2,2013,en fe
8e7ZM,r4rk1/1pp2pp1/2q3p1/4P3/1p1P1BP1/1PnQ1N1P/1KP5/R6R w - - 7 23,f3d2 c6h1 a1h1 a8a2 b2c1 a2a1 d2b1 a1b1 c1d2 b1h1,2056,op sp
5nsAC,7k/1p4pp/pBb2pn1/3r4/P3q3/1P3N1P/2Q2PP1/3R2K1 w - - 0 30,c2e4 d5d1 e4e1 c6f3 e1d1 f3d1,2015,ab fe
9i2t1,6rk/pp2p2p/2p2r1B/1qP4R/3P3Q/2n5/P5PP/4R1K1 w - - 0 27,h6g5 b5f1 e1f1 c3e2 g1h1 f6f1,2094,al gr mt op
BPY2b,8/8/pR6/2pk4/2r3P1/8/6K1/8 w - - 0 41,b6a6 c4g4 g2f3 g4d4,2083,en ve
2uSNN,4r1k1/ppqn1pp1/2p2np1/3p2B1/3P4/5NPP/PPPQ2P1/4R1K1 b - - 0 17,c7g3 e1e8 f6e8 g5f4 g3f3 g2f3,2017,ge
0qNYC,r4rk1/1pp1nppp/2p5/8/p3Pqb1/P1B5/1PPQ2PP/1K1R1B1R b - - 3 15,f4e4 d1e1 e4d5 e1e7,2093,sp
LctYB,r3r1k1/ppp2ppp/1n6/n4qB1/3PN3/2P4P/P1Q2PP1/4R1KR b - - 13 19,a5c4 e4f6 f5f6 e1e8 a8e8 g5f6,2005,ab
398It,5r2/5pk1/p2Q2p1/1p1Pp3/5n2/2N1q3/PPP2R2/1K3R1r w - - 1 27,f2f4 e3e1 c3d1 e1d1 f1d1 h1d1,2066,gr mt
73TWn,5k2/5p1p/8/P1Nb4/1r6/5PK1/8/R7 b - - 0 38,b4c4 c5d7 f8g7 d7b6 c4c5 b6d5,2014,en ga
5sUNh,8/8/3k1pp1/1K2p1p1/4P1P1/5P1P/8/8 b - - 1 60,d6e6 b5c6 e6e7 c6c7,2054,en ve
KSW0i,6k1/1q2bp1p/4p1pn/4PP2/2Q1N1P1/1P1KB2P/8/8 b - - 0 43,g6f5 e4f6 e7f6 e5f6 h6g4 h3g4,2022,en ge
CvLyG,8/1p1qkpp1/1B3n1p/3p4/4r3/5Q1P/5PP1/2R3K1 b - - 7 35,d7e6 f3a3 e6d6 b6c5,2009,en fe
9TCtW,8/pQ6/5k2/2P5/3p4/P4PK1/8/6q1 w - - 1 37,g3f4 g1g5 f4e4 g5e3 e4d5 e3f3 d5c4 f3b7,2008,al en sp
Agtzu,8/2p5/3b2pp/5p2/2k5/2p2KP1/r1N1RP1P/8 b - - 3 44,c4d3 c2e1 d3c4 e2a2,2038,ab en
8PDEA,1r1r2k1/2R3pp/pp3p2/4p3/4Q3/1R5P/q1P2PP1/6K1 b - - 1 24,d8c8 e4c4 g8h8 c7c8 b8c8 c4c8,2056,en gr mt
Aalqn,r4r2/pp4kp/2pQPbp1/q1p2p1P/5P2/1P1B2P1/2P4K/3R1R2 b - - 3 27,a8d8 h5h6 g7h6 e6e7 f6e7 d6e7,2065,ga
KXXgx,8/8/4p3/3k4/8/p3KP2/P4P2/8 w - - 2 41,e3f4 d5d4 f4g5 d4c3,2081,en ve
FseJv,2k4r/pppq1p2/1b2p1p1/6Bp/1PP2P2/4p3/P3Q1PP/5R1K b - - 0 24,d7d2 e2d2 e3d2 c4c5 b6c5 b4c5,2065,en ge
ESken,r1b2rk1/pp2ppb1/n1p3p1/q2p3p/3PnB1P/P1N1PN2/1PP1BPP1/R2QK2R w KQ - 1 11,b2b4 a6b4 a3b4 a5b4,2052,fe
2SkFt,r2r2k1/ppq2p2/6pQ/4n3/3pb3/7R/PPP2PPP/4R1K1 b - - 3 24,f7f6 h6h8 g8f7 h8h7 f7e6 h7c7,2024,sp
GnL4I,r2qr1k1/p4p2/2p2npp/1p1bN3/3P4/2P2P1P/4R1P1/1B1QR1K1 b - - 0 24,f6d7 e5c6 d5c6 e2e8 d8e8 e1e8,2050,ab ga
6Trfs,R1r3k1/1pq1Rppp/8/1P6/2nP1n2/8/Q4PPP/2r1N1K1 b - - 2 24,c4d6 a2f7 d6f7 e7e8 c8e8 a8e8,2021,gr mt op
9txks,8/1p5N/4k1P1/pP5p/P3K3/6b1/8/8 b - - 0 54,g3e5 h7g5 e6f6 g6g7 f6g7 e4e5,2042,al en
35x4b,5r2/8/2pkrP1p/2n1pR2/2QpP1p1/3P4/1q1N2PP/3R2K1 w - - 3 33,d1f1 b2d2 f1c1 d2a5,2038,ve
DMw2k,8/p2b3p/B5p1/2kp1p2/1p3P2/1P1KP1P1/P6P/8 w - - 4 37,h2h3 c5b6 d3d4 b6a6,2034,en ge
AgKZr,3r2k1/ppp4p/5q2/3P4/4p1Q1/8/P4P1P/R6K b - - 3 24,f6g6 g4h4 d8d5 a1g1,2094,en fe
HWFxJ,8/1P2k1p1/1R5p/1r3p2/3B4/5PKP/5P2/q7 w - - 0 40,b6b5 a1g1 g3f4 g1g5 f4e5 f5f4 e5e4 g5b5,2027,ab en sp
8oMkf,4r1k1/3Q1ppp/5r2/8/7n/2P1q3/PP3RPP/5RK1 b - - 2 29,f6g6 d7f7 g8h8 f7e8 e3e8 f2f8 e8f8 f1f8,2003,ga gr mt op
JLaho,r3r1k1/1q3pp1/2N2P1p/n2P1Q1P/2N2P2/p1b1P3/P1K5/6RR b - - 0 28,a5c4 g1g7 g8f8 g7g8 f8g8 f5g4 g8h7 g4g7,2064,al mt op
JLCWU,8/5k2/1p6/2p2PP1/p5K1/8/1P6/8 w - - 0 49,g4f4 c5c4 g5g6 f7f6 f4e3 c4c3 e3d3 c3b2 d3c2 a4a3,2094,en ve
7tXAw,5r2/pp2N1pk/7p/2P1P3/2Q2P2/3q2N1/3r3P/5R1K w - - 2 34,c4e4 d3e4 g3e4 d2d7 e7f5 f8f5,2074,ge
CcTJH,1r3rk1/1p3ppq/5b1p/2PBp2Q/1p1n4/3P3P/6RP/2B3RK b - - 4 26,h7f5 h5h6 f5h7 h6f6,2011,fe
9luVR,3r1rk1/p3bppp/2p2n2/4p2q/1PN1P1b1/2PBQ3/P5PP/R1B2RK1 w - - 4 16,h2h3 d8d3 e3d3 g4e2 d3c2 e2c4,2019,ga op sp
3cNQp,4r1k1/pp3pbp/6p1/3q1b2/3pNB2/1PpP1QP1/P1P2P1P/4RK2 b - - 3 20,f5d7 e4f6 g7f6 e1e8 d7e8 f3d5,2004,ab
CQ9SI,5k2/pppR1ppp/8/8/1PPB4/P7/5KPP/2b1r3 b - - 0 31,e1e7 d7d8 e7e8 d4c5 f8g8 d8e8,2075,al en gr mt
JlEda,8/pp6/3k4/2p3pp/2PP4/1K3P2/P5P1/8 w - - 0 31,d4d5 b7b5 c4b5 d6d5 b3c3 c5c4,2053,al en ve
6IhiE,rn5k/p5pp/1qp5/1p1n1r2/5PP1/1QN4P/PP6/3R1R1K b - - 2 21,f5f4 c3d5 f4f1 d1f1 b6d8 d5c7 b8d7 c7a8,2054,ge
KbVMD,2rr3q/pbk5/3b1pR1/1ppPpQ2/2P5/1P6/P4PPP/R1B3K1 b - - 3 28,d8g8 g6h6 h8g7 h6h7 g7h7 f5h7,2093,fe
Ax90V,5r2/1p1r2k1/pq1pp1pp/4p3/P1P1P3/1PQ3N1/3R2PP/3R1K2 w - - 2 35,f1e1 b6g1 e1e2 g1g2 e2d3 f8f3 d3c2 f3c3,2023,sp
I8xtZ,rn1qkbnr/2pppppp/b7/8/8/5N2/1PPPQPPP/RNB1KB1R w KQkq - 0 7,e2e4 a6b7 e4b7 a8a1,2031,ab
KnDas,rn2Rbk1/ppr2ppb/7p/3P1P2/8/PP1B3q/1K1Q3P/2R5 b - - 1 27,c7e7 e8f8 g8f8 c1c8 e7e8 d2b4 f8g8 c8e8,2040,al gr mt op
MVWZw,2r2q2/pbp3kp/1p1p2p1/nP1N1rN1/8/8/P1PQ1PPP/2KRR3 b - - 2 18,f5d5 g5e6 g7g8 d2d5 b7d5 e6f8,2067,ga
FK8oD,8/7p/6k1/8/4pK1p/4P3/6P1/8 b - - 1 48,h7h5 f4e4 g6g5 e4f3 g5f5 e3e4 f5e5 f3e3,2048,en ve
C4WNN,4r1n1/1N3kp1/p4p2/3p1r2/1b6/2N1B3/PPn2PPP/R4RK1 w - - 0 20,a1c1 c2e3 f2e3 f5f1 g1f1 e8b8 c3d5 b8b7 c1c7 b7c7,2012,ge
8k10M,8/6bk/7p/1Q1Rnr1r/2B1p3/1P3pP1/P1P2P2/5RK1 w - - 7 33,g3g4 f5g5 b5d7 e5d7 d5g5 h5g5,2098,fe
DDzLN,6rk/pp4q1/5r1p/3B4/3Q4/1P2P3/P6P/R6K b - - 2 35,f6f2 a1g1 g7d4 g1g8 h8h7 e3d4,2000,en op sp
7rWL9,r6k/1b1pqp2/p1n1p2Q/1p3B2/6r1/P4N2/1P3PPK/R7 b - - 4 27,h8g8 f5h7 g8h8 h7g6 h8g8 h6h7 g8f8 h7h8,2075,ab mt
D5Uu5,2kq4/p1p2Q1p/1p2P1pb/8/8/2P3B1/PP1r1P1P/1K5R w - - 1 24,e6e7 d8d3 b1a1 d2d1 h1d1 d3d1,2064,en gr mt
2NI9U,r5k1/1bpnq1pp/pb2r3/1p2P1N1/8/1Q5P/PB1N1PP1/R3R1K1 b - - 4 23,e7g5 b3e6 g8h8 d2e4 b7e4 e1e4,2089,ga
607Md,r2q1rk1/pp4pp/3p4/2pPnB2/2P1N3/4b3/PP4PP/R2Q1R1K b - - 3 17,e3d4 f5h7 g8h7 d1h5 h7g8 e4g5,2059,al op ve
MHupl,3r1rk1/p1qb1ppp/1pnRp3/3n4/2P5/1N2BQP1/PP3PBP/3R2K1 w - - 1 20,c4d5 c6e5 f3h5 c7d6 e3f4 f7f6,2042,ge ve
2RI31,3r2k1/p4ppp/5n2/8/2q5/4QP2/P2B1P1P/R2KR3 w - - 7 29,e3a7 c4c3 a7e3 c3a1,2009,fe
MV1Bq,8/3Q1Bp1/k7/P3p1K1/5q2/8/8/8 w - - 2 56,g5g6 f4h6 g6f5 h6h3 f5e5 h3d7,2077,en sp
H1wYu,r2qkb1r/pp1n1pp1/2p1Bnbp/6N1/3P2P1/5N1P/PPP1QP2/R1B1K2R b KQkq - 0 11,h6g5 e6f7 e8f7 f3g5 f7g8 e2e6 g6f7 e6f7,2014,ab al mt
4D9vy,R2n1B1k/1p3Rpp/p7/8/6b1/2q5/P1N3PP/6K1 b - - 0 22,d8f7 f8c5 g4c8 a8c8 f7d8 c8d8,2022,ab en gr mt
BnSmO,2kr3b/1pp1qp2/p5p1/5b2/3Bn3/1QN2B2/PPP2PP1/2KR4 w - - 3 19,d4h8 e7g5 c1b1 d8d1 f3d1 e4d2 b1a1 d2b3,2093,al ga
DRBRd,5k2/5ppp/b7/1p2pN2/2p1Pb2/2P2P1P/BP4P1/3K4 w - - 4 28,f5d6 g7g6 b2b3 f8e7 d6c4 b5c4,2014,en ge
Ax8Io,1kr5/1pq3p1/pr2p3/3pP1pP/8/P3Q3/1PPR4/1KR5 w - - 0 30,e3g5 c7c3 b2b3 b6b3 c2b3 c3c1,2097,en fe
G2SpM,8/2R2R2/4k1p1/p2pP3/4q3/1P6/KBn5/8 b - - 8 49,d5d4 f7f6 e6d5 f6d6 d5e5 c7e7 e5d6 e7e4,2008,en sp
669z7,3R2rk/1p3prp/p3p3/8/4b2q/P1Q5/1PP5/1K1R4 b - - 3 33,e4f5 d8g8 h8g8 c3c8 h4d8 c8d8,2051,al fe gr mt
ChXne,6r1/1ppb1k1p/3p1p2/p1nP1P2/3NP1r1/6R1/PP4BP/4R1K1 w - - 3 25,g1f2 g4g3 h2g3 c5d3 f2e2 d3e1,2015,ga
6f02Z,3r2k1/2R5/5K2/p4p2/5P2/6P1/7P/8 w - - 0 49,c7f7 d8d6 f6e7 d6d7 e7d7 g8f7 d7c6 a5a4,2034,al en ve
61eWP,r4rk1/1p4pp/1p6/pP1pP1pb/P2P1R2/2Rq3P/3B2P1/4Q1K1 b - - 1 25,d3g6 f4f8 a8f8 g2g4 h5g4 h3g4,2058,ge
3T3Fa,3r2k1/1p3pp1/7p/p7/PP5P/1B1K1Q2/3R1PP1/q7 w - - 7 32,d3c2 d8c8 c2d3 c8c3 d3e2 c3f3,2004,en ga sp
Kl92Y,r4rk1/pp2bppp/n3pn2/qPp1N3/5B2/P2B4/1P2QPPP/2KR3R b - - 0 14,a6c7 e5c4 a5b5 f4c7,2053,ab
HSCP2,2r3k1/1p1R2pp/p7/P4Q2/8/2p2PPP/5q2/7K b - - 6 37,f2g3 f5d5 g8h8 d7d8 c8d8 d5d8,2028,en gr mt
EjxDF,8/8/7p/2kp1P2/8/3K3P/8/8 b - - 0 51,c5d6 d3d4 h6h5 h3h4 d6c6 d4e5 d5d4 e5d4 c6d6 d4e4,2049,en ve
1zILw,2b3k1/5pbp/6p1/3Pr3/3Bp1P1/1P2Q2P/q1P2P2/3RK3 b - - 5 29,e5e8 d4g7 g8g7 e3c3 g7g8 d1a1 a2a1 c3a1,2046,al ge
5Pwyx,r4rk1/pp3ppp/2p1b3/3p2Q1/2B1qB2/7P/PPP3P1/R4R1K b - - 0 18,e4c4 f4e5 f7f6 f1f6,2090,fe
89HuQ,8/6R1/7P/8/7k/5p2/r7/5K2 b - - 0 51,a2a6 h6h7 a6h6 g7g1 h6h7 g1h1 h4g5 h1h7,2029,en sp
7ljc1,1r3qk1/p5p1/3p1pQp/2pP1P2/4N2R/3n3P/P5P1/6K1 b - - 1 32,g8h8 e4f6 f8f6 h4h6 h8g8 g6h7 g8f7 h6f6,2058,ab en fe
M7NH4,8/p4q1p/6pk/4Q3/4P3/P4B2/3p1PPP/2r2NK1 w - - 1 38,e5g3 c1f1 g1f1 f7c4 f1g1 c4c1 f3d1 c1d1,2021,al en gr mt op
5kxsO,3r3k/2q5/2p1r2p/p1Q1Npp1/Pp1P1P2/1P4P1/7P/3R2K1 b - - 0 30,d8d5 c5f8 h8h7 f8f5 h7g7 f5e6,2057,en ga
DGqNp,8/8/5k2/5p2/7K/7P/8/8 w - - 2 61,h4h5 f6e5 h5g5 f5f4 g5g4 e5e4 h3h4 f4f3 g4g3 e4e3,2096,en ve
5jNUC,1r3rk1/2pq1pb1/Qp1p2pp/p3P3/2P1n3/P3PNBP/1P3PP1/R3R1K1 w - - 3 22,a1d1 e4c5 a6b5 c7c6,2023,ge
7lZVb,8/1k3R2/2q5/p3r3/1p6/6P1/R1p2B1P/6K1 b - - 1 48,b7a6 f7a7 a6b5 a7a5 b5c4 a2c2 c4b3 c2c6,2004,en sp
GGX36,3Q4/p5pk/7p/4r3/3p3P/1NPq2P1/P7/K3R3 w - - 2 35,e1e5 d3d1 a1b2 d4c3 b2c3 d1d8,2035,ab en
42Wrh,4r1k1/1p4pp/pqbBp1n1/3pP3/8/2N2Q2/PPP3PP/5R1K b - - 4 20,b6b2 f3f7 g8h8 d6f8 e8f8 f7f8 g6f8 f1f8,2027,gr mt op
KG2Mm,2rr2k1/p2q1ppp/2p3b1/3p4/B7/2Q5/PPP2PPP/3RR1K1 w - - 1 19,e1e2 d7g4 c3f3 g4a4,2023,ga
02fT9,r2q1rk1/p1p1n1pp/1pnp4/bN2pP2/P1P5/5NB1/5PPP/1R1Q1RK1 b - - 0 16,e7f5 d1d5 g8h8 d5c6 a7a6 b5a3,2005,ga ve
FJ7UV,r4rk1/qp1N1pp1/p4b1p/8/1P2n3/P6P/4BPP1/3RQRK1 w - - 5 21,d7f8 f6c3 e2d3 c3e1,2063,ge
3AFlS,1r4k1/2p3pp/P1np4/1P4q1/5r2/7b/2QN1PPP/R4RK1 w - - 0 24,c2c6 h3g2 c6g2 f4g4 g2g4 g5g4,2054,fe ga op
F1Nf9,r1b2R2/ppp4R/3p2k1/1B1P4/8/1NB3q1/PPP2p2/2K5 b - - 0 29,g6h7 f8h8 h7g6 h8g8 g6h5 g8g3,2099,sp
FQ6kb,5r2/1p2r1kp/p1p3p1/3pNq2/3P4/5PQP/PP4PK/4R3 b - - 0 37,f8f6 e5g6 h7g6 e1e7,2020,ab en
Dqoyb,2rb3k/5r1p/p1qp1p1B/3N1P1P/2p5/P7/1PPQ4/2K3R1 b - - 7 28,c4c3 d2g2 c3b2 c1b1 c6c2 g2c2 c8c2 b1c2,2054,ve
0JQJQ,r4rk1/5p2/p2p2pp/1ppPbNq1/4Pn1P/2P1RQ2/PPB3P1/R5K1 b - - 0 24,g5h5 g2g4 g6f5 g4h5,2071,ge
AyHpa,6rr/3q1k2/PPp2p2/2Ppn3/3N4/4P1Q1/5PPP/R4RK1 w - - 5 36,g3f4 d7h3 f4g3 g8g3 f2g3 h3h2,2092,fe
27l8N,5Q2/1b5p/p5pk/1p6/3q3P/P7/1P4P1/5B1K b - - 5 44,h6h5 f1e2 h5h4 f8h6 h4g3 h6h2 g3f2 h2g1 f2e2 g1d4,2087,en sp
3KmZs,8/1N4p1/4k2p/4p3/4P2P/1R1n1N2/2r3nK/8 w - - 2 40,b3d3 g2e1 h2g1 e1d3,2073,ab en
0Pydr,8/1p6/1Pk5/1bPp2p1/1K1P1pP1/8/8/3B4 w - - 14 45,d1b3 f4f3 b3c2 f3f2 c2g6 c6d7,2039,en ve
7IgCX,2kr3r/1ppq4/p1n1pRpp/3p4/3P2P1/P1N1P3/1PP3KN/R2Q4 w - - 0 19,f6g6 d7f7 d1d3 c6e7 a1f1 f7g6 d3g6 e7g6,2094,ge
KtC9t,r4qk1/2Q2pp1/3P1b1p/ppp5/3p4/P2P2Pb/BBP2P1P/4R1K1 b - - 0 23,a8e8 c7f7 f8f7 e1e8 g8h7 a2f7,2094,fe op
JU4Rw,1r5k/2R2Qb1/7p/P2p4/8/7P/5PP1/1rKR4 w - - 1 36,c1c2 b8b2 c2d3 b1d1 d3e3 g7d4 e3f4 b2f2 f4g4 f2f7,2033,al en sp
IpDEs,r3rk2/2q3p1/p2p2Qp/1Pn1p3/3nb2B/P1N4P/BPP2PP1/2KR3R w - - 0 21,c3e4 c5d3 c1d2 c7c2 d2e3 c2e2,2042,ab fe mt
EZkWi,3r3k/p5pB/1p2p2p/4P3/P7/5q2/2Q3R1/6K1 w - - 0 35,h7e4 d8d1 g1h2 f3f4 g2g3 d1d2 c2d2 f4d2,2010,en ga
AVNeb,8/1p6/2p5/2P4k/6r1/P3PBp1/6K1/8 w - - 0 62,f3g4 h5g4 a3a4 g4h4,2098,en ve
FYLMT,r5Q1/3k1p2/1q1p1p1p/bppPrN2/Pn2P3/4R3/5PPP/R5K1 w - - 6 25,g8a8 e5e8 a8e8 d7e8,2050,ge
BGgjh,4r1k1/pbpp1p2/2p2bpB/8/8/1B6/PP3PPP/3R2K1 b - - 0 23,f6g7 b3f7 g8f7 d1d7 f7e6 d7g7,2000,al en sp
BqxcL,5rk1/5qpr/2n2P2/p2p2Q1/1ppP1R2/2P3Pb/PP1B3P/4R1K1 b - - 4 26,h7h5 f6g7 f8c8 f4f7 h5g5 f7f8 g8g7 f8c8,2022,ab
8TvcQ,4r1k1/1pp1rpp1/p2b1q1p/4N3/2Q5/PPN4P/2P2PP1/3RR1K1 b - - 0 23,d6e5 c3d5 e5h2 g1h2 f6d6 d5f4 e7e1 d1d6,2084,ga
0qjas,8/5p2/6k1/1p1K4/1P4P1/7P/3p1n2/5R2 w - - 0 56,d5c5 f2d3 c5b6 d3e1,2081,en ve
MmgW9,5rk1/pp3qp1/2p1p3/3p1r1p/3Pn2Q/2P2N1P/PP2RPP1/5RK1 w - - 2 25,f3e5 f5e5 d4e5 g7g5 h4e4 d5e4,2085,ge op
AJigd,1k1rR3/pp6/3P2pr/3p1q1p/2nP3P/P1P3P1/1P2QP2/2K1R3 b - - 1 24,h6h8 e8h8 d8h8 e2e8 h8e8 e1e8 f5c8 d6d7,2047,fe op
49Xk7,r1k5/pp6/2n2q2/2Q1N1P1/1P1n4/8/1P3PP1/3K3R b - - 0 26,f6e5 c5e5 c6e5 h1h8 c8d7 h8a8,2013,en sp
C3Ye2,6k1/p4Rpp/2q5/1pP1p3/1P1bP3/1B4P1/6KP/8 b - - 0 41,c6e4 g2h3 e4e3 f7f3 e3b3 f3b3,2046,ab en ve
KdKFI,3r1rk1/Qp3p1p/5R2/8/6b1/6P1/PP2qPBP/R5K1 w - - 1 19,h2h4 e2b2 f6f4 b2a1,2024,ga
BoP00,5bk1/pppq2pp/3p2n1/3Pp2b/4P1n1/2PB4/PPQNN1PP/4B1K1 w - - 0 19,d2f3 g4e3 c2d2 e3g2 g1g2 d7g4,2031,al op
GmaaG,r2r4/1q3pkp/4pNp1/2Q1Pn2/5P2/8/1PP2RPP/2R3K1 w - - 3 25,c2c3 d8c8 f6e8 c8e8,2058,ge
Kj6kb,r7/1R6/4p1qk/3p1p1p/3P1P1P/r3P3/4Q1RK/8 b - - 0 39,g6f6 e2h5 h6h5 b7h7 f6h6 g2g5 h5h4 h7h6,2020,al en fe mt op
Ar8wX,7r/5pk1/p4n2/7q/2pQB3/P1P3p1/1P3PP1/3R1K2 w - - 0 33,f2g3 h5d1 d4d1 h8h1 f1e2 h1d1,2009,en op sp
DYgP0,r4rk1/1p3ppp/1bpp4/8/p1P1B1Q1/1N4P1/Pq2P2P/1R1K3R b - - 1 19,b2a2 b3c1 a2a3 b1b6,2007,ab
2IMGo,r3kb1r/pb1pqp1p/2n3p1/2pQ2B1/1p6/8/PPP1PPPP/2KR1BNR b kq - 4 10,f7f6 g5f6 f8h6 e2e3 e7f6 d5d7 e8f8 d7b7,2011,ga
AYz02,r3q1k1/ppp2ppp/5b2/3P1b2/3n4/N2BB3/PP3PPP/R2Q2K1 b - - 5 17,e8e5 e3d4 e5d4 d3f5 d4b2 a3c2,2041,ve
BTCo0,2N2b2/8/k2p2p1/1n1Pp2p/1P2Pp1P/1K3P2/6P1/4B3 w - - 21 45,b3a4 b5d4 b4b5 a6b7 c8d6 f8d6,2075,en ge
Gqfpn,1k5q/p3b3/1p6/3pPQ2/5nP1/5N2/P1P4K/5R2 w - - 0 31,h2g1 e7c5 f1f2 f4h3 g1g2 h3f2,2002,en fe ga
3trOQ,4rrk1/2p3p1/2pp4/p4qb1/2P4P/P1Q2P2/1P4P1/4RK1R w - - 0 27,e1e8 f8e8 h4g5 f5b1 f1f2 b1h1,2001,en sp
C3mJ8,r4rk1/pbp1n1pp/1p2p3/4q3/4N3/3B2P1/PPP1Q1PK/4RR2 b - - 1 18,b7e4 d3e4 f8f1 e4h7 g8h7 e2e5 f1e1 e5e1,2030,ab
1KOAH,3rkr2/2Qb3R/p2p2p1/2p5/1p1nP3/4N3/PPPKNq2/R4B2 w - - 9 25,c7d6 d4f3 d2c1 f2e3,2025,al
CyiDn,6rk/r4p1p/p2NpPpQ/4P3/q2p2P1/2n5/P5RP/5R1K b - - 5 34,d4d3 g2g3 g6g5 g3h3 a4c6 f1f3 c6f3 h3f3,2082,ve
BxybI,5r1k/pp3qp1/2p5/3n1rQp/3PRB2/2P3PP/PP3P1K/4R3 w - - 2 28,g5h4 g7g5 h4g5 f5g5,2005,ga ge
3RscL,6k1/p1p3pp/1pn2p2/5b2/1bPrN2q/2B2P2/P2Q2PP/1R2R1K1 w - - 0 32,d2e3 d4e4 f3e4 b4c5 e3c5 b6c5,2050,fe op
GD59k,r4k2/pp3p1R/2p5/8/P1P5/3Br2P/1B5K/8 b - - 0 28,e3d3 b2f6 f8e8 h7h8 e8d7 h8a8,2044,en sp
03BQX,5Rr1/1pkb2r1/3p1Q2/4p2p/2PqP2P/3Pn1P1/2B5/2R4K b - - 4 42,g7g3 f6d8 c7c6 c2a4 c6c5 d8a5 b7b5 c4b5,2069,ab
1OY2c,2Q5/p4ppk/1p3bq1/3n3p/1P1Np3/P2bP1PP/1B3PB1/6K1 w - - 3 30,c8b7 d5e3 f2e3 g6g3 d4f5 g3e1 g1h2 f6b2,2061,al
F13Dj,8/1P6/1r3p2/4kPp1/2K3P1/8/6B1/8 b - - 10 56,e5f4 c4c5 b6b1 g2c6 f4g4 c6b5,2079,en ve
5s7Pe,3b4/8/1p4k1/2p1pppp/P7/4K2R/2P2PPP/8 w - - 0 35,f2f3 g5g4 f3g4 f5g4 h3g3 d8h4 e3d3 h4g3,2014,en ge
Lmeli,8/2p2pk1/1p2N1p1/p2pPn2/3q1P1r/7P/2P3QK/6R1 b - - 0 35,f7e6 g2g6 g7f8 g6f6 f8e8 f6e6 f5e7 g1g8,2068,en fe mt
9WBbz,r3k1nr/ppp2ppp/2np2q1/1Nb3B1/2B1P1b1/1Q3N2/PP3PPP/R4RK1 b kq - 4 10,c5b6 b5c7 b6c7 b3b7,2001,ab sp
HXJiZ,5nk1/6p1/3R4/p1Pp2r1/Pp1P3p/1P3P1P/6P1/6K1 b - - 1 30,g8f7 c5c6 f8e6 c6c7 e6c7 d6d7 f7e6 d7c7,2064,en ga
FHnIA,5r1k/ppq3p1/3b3p/3Q4/3PR3/2P4P/PP3rP1/1R3NK1 w - - 0 26,e4e6 f2f1 b1f1 d6h2 g1h1 f8f1,2001,al mt op
EYkVn,8/8/5p1P/5K2/1r4P1/8/1k6/8 b - - 0 55,b4b6 h6h7 b6b8 f5f6 b2c2 g4g5,2003,en ve
La3Ha,r4r1k/1bq1b3/4Q3/p1pnPp2/P1B3P1/1P3N1P/5P2/R3R1K1 w - - 1 27,c4d5 a8a6 e6a6 b7a6,2048,ge
GKHTK,R7/5pbk/2p3pp/8/8/4p1P1/1q4BP/4Q1K1 w - - 0 29,a8a5 g7c3 e1e3 c3d4,2029,en fe ga
Fph3S,4R3/8/p2r1k2/8/PPPp4/1K1P4/6p1/4Rr2 b - - 3 44,g2g1q e1f1 g1f1 e8f8 f6e5 f8f1,2030,en sp
MfZLP,4r1k1/pR3ppp/1p5r/3p4/1Q1P4/3Bq2P/PP4PK/2R5 w - - 2 25,c1e1 h6h3 g2h3 e3f2 h2h1 e8e1 b4e1 f2e1,2022,ab op
532fE,k5r1/1p6/p6q/5R2/8/2N3P1/PPP2KQ1/8 w - - 5 31,f2e1 h6c1 c3d1 g8e8 g2e2 e8e2 e1e2 c1c2,2023,al en
9h0Dx,8/5p1p/4p3/pp2P3/1k3PP1/5K2/5P2/3B4 w - - 0 31,f3e2 b4c3 e2e3 a5a4,2032,en ve
3LcAt,r1b1r1k1/p4ppp/1p1b4/3n4/4n2q/PP1N2N1/1B1P1PPP/1BRQ1RK1 w - - 5 20,d1f3 c8g4 f3g4 h4g4,2082,ge
L4xk7,1r2k2r/pp6/2p1pnq1/N1Pp4/1P1P2p1/P3P3/5RP1/3Q1RK1 b k - 3 24,g6h6 f2f6 h6e3 f1f2 g4g3 f6e6 e3e6 f2e2,2076,fe op
546Dq,1r1Q4/5pk1/4p1p1/4P3/3QP1Pp/2R1K2P/P7/6q1 w - - 1 50,e3d3 b8d8 d4d8 g1d1 d3e3 d1d8,2018,en fe sp
0ERtW,r3kb1r/pb1q1ppp/1pn1p3/8/3N4/P1PQ2P1/4PPBP/R1B2RK1 b kq - 0 12,f8e7 d4c6 b7c6 d3d7 e8d7 f1d1 e7d6 c1f4,2066,ab al
CV798,2k2r2/ppP4p/3N4/4Pn2/7q/1B2P2r/P1P1QPK1/6R1 b - - 2 27,f5d6 b3e6 c8c7 e5d6 c7d6 e6h3,2091,ga
7Xezt,8/2R5/6p1/8/1k3PPP/1b6/p4K2/8 w - - 3 47,c7b7 b4a3 b7a7 b3a4,2083,en ve
CFaja,rnb1k1nr/1p3ppp/4p3/1P1P4/pb2P3/3B4/qBQ2PPP/1N3KNR b kq - 0 11,b8d7 d3c4 a2b2 c2b2,2073,ge
4SwhJ,r4rk1/p4ppp/4pn2/q2p4/Pb1N4/4P3/1B3PPP/R2Q1RK1 b - - 0 18,f6e4 d4c6 a5b6 c6b4 b6b4 b2a3 b4c4 a3f8,2059,sp
LpagH,3rr1k1/p4pp1/bp3q1p/2pPn3/P1P3Q1/BP6/4NPPP/R3R1K1 w - - 1 20,g4g3 e5c4 b3c4 e8e2,2084,ab
223TP,r2r3k/1p2qpp1/2p2n1p/p7/P1N1PpBP/2P2P2/1P3Q2/3R1R1K w - - 8 31,f1g1 d8d1 g1d1 f6g4 f3g4 e7e4 h1h2 e4c4,2059,ga
79OHh,r7/pp3r2/4R2k/3p3P/1n1P2Q1/1q6/6P1/2K2B1R b - - 1 28,h6h7 e6h6 h7h6 g4g6,2045,al mt op
Jg2Wl,8/8/1k2p3/p2pP3/3P4/1KP5/8/8 w - - 0 58,c3c4 d5c4 b3c4 b6c6,2046,en ve
9To26,2r1r1k1/6pp/p3p1n1/1p1q1p2/1P3n1b/P3R1NP/1B3P1K/1Q2RB2 b - - 3 31,c8c6 e1d1 d5d8 d1d8,2010,ge
2znfX,r2r2k1/pp2bp1p/2b1p1p1/3qR3/5P2/P1BB3Q/1PP3PP/5RK1 b - - 4 18,d5d6 h3h7 g8h7 e5h5 h7g8 h5h8,2018,al fe mt op
828dU,7r/5p2/8/2p1k3/p7/3Pp1P1/B7/2R2K2 w - - 0 34,c1e1 h8h1 f1e2 h1h2 e2e3 h2a2,2095,en sp
GPtdD,3r1b2/ppprnppk/7p/4pPPQ/2N1q3/1KP1BR2/PP5P/6R1 b - - 0 28,e7f5 g5g6 h7g8 h5f5 e4f5 f3f5,2098,ab
2R2DZ,1q3k2/P2n1ppp/2Q1p3/5b2/2nP4/4PN2/1P1K1PPP/R7 w - - 0 20,c6c4 b8b2 d2d1 b2a1 d1e2 a1a7,2004,en ga
Ba4aZ,8/1p4R1/p1pk4/3p2P1/3K4/8/PPP4r/8 w - - 3 42,g5g6 h2h3 b2b4 b7b6,2082,en ve
HI83j,r1b2rk1/pp1ppp1p/6p1/2P5/3QN3/1R6/q1P2PPP/5RK1 b - - 0 14,a2c2 b3b2 c2b2 d4b2,2029,ge
FgVae,6qk/pQ4pp/2p5/1p6/8/2Bb1rP1/PP5P/4R1K1 b - - 1 25,g8f8 b7g7 f8g7 e1e8 f3f8 e8f8,2090,en fe mt op
1wcY5,Rn1k3B/1q2p3/6Q1/2p5/1p1p4/7P/1KPp2P1/8 b - - 0 39,d2d1q a8b8 b7b8 g6g8 d8d7 g8b8,2092,en op sp
Fpbxr,r1b1k2r/2pp1pp1/pp5p/2b1N3/P1QpPB1P/3P4/1PPK1P2/R6q b kq - 1 17,h1a1 c4f7 e8d8 e5c6 d7c6 f4c7,2028,ab mt
2rYRi,8/1p6/k1p1R1p1/P5p1/1PK3P1/2Br3P/7r/8 b - - 8 49,d3f3 b4b5 a6a7 c3d4 a7b8 d4e5 b8c8 e5h2,2086,en ga
KWZHW,1r4k1/5ppp/Q1p1p2q/8/3P4/2P2PP1/Pr3P2/R3R1K1 w - - 2 25,a6c6 b2f2 g1f2 b8b2 e1e2 h6h2,2046,al en op
MR9uS,8/8/4k2p/p1p5/1p2P1P1/1PP1K3/1P6/8 w - - 2 37,e3f4 b4c3 b2c3 c5c4 b3b4 a5a4,2002,en ve
B3mY4,8/6k1/1p3p1p/pB4p1/P2p2P1/3P1K1P/3B4/7r b - - 6 43,h1h3 f3g2 h3h4 b5d7 h6h5 d2e1 h5g4 e1h4 g5h4 d7g4,2095,en ge ve
F7rTa,1k6/pp6/2p2p2/2P1bBp1/1P2N1P1/P7/K1Q2P2/5q2 w - - 8 42,c2d2 f1c4 a2b1 c4b3 b1c1 e5f4 d2f4 g5f4,2062,en fe
6YBgI,8/5P2/1r4p1/7p/7P/5k2/8/4RK2 b - - 0 60,b6f6 f1g1 f6f7 e1f1 f3g4 f1f7,2018,en sp
CrZSs,1r5k/6pB/p2Rb1N1/2p5/4Q3/1P2P1P1/2PK3P/q4r2 b - - 1 28,h8h7 g6e7 g7g6 e4g6 h7h8 g6h6,2039,ab mt
MRon2,k1r5/P7/4p3/1q5p/1pN1Q1pP/8/1P6/6K1 b - - 0 42,b5b7 e4b7 a8b7 c4d6 b7a7 d6c8,2057,al en ga
3VYI5,1R6/6p1/p3pkp1/3p4/3P1P2/6r1/5KP1/8 b - - 7 45,g3g4 g2g3 g6g5 f2f3 g5f4 f3g4,2005,en ge
KRVYn,r1q3k1/1pp1p1b1/3NNpr1/p2Pn2p/3Q4/4B2p/PPP2PP1/R4RK1 w - - 0 22,d6c8 e5f3 g1h1 h3g2,2046,fe mt
KeYEw,8/8/4p1kp/4p2p/4P1q1/3P1rP1/4Q2P/1R5K b - - 4 38,g6g5 b1b8 g5g6 b8g8 g6f7 g8g4,2067,en sp
6IYpt,2kr2r1/p4p1p/1pp4q/8/4P3/2NPnQ1P/PPP3P1/2R2RK1 w - - 1 22,f1f2 e3g2 g1h2 h6c1,2017,ab
2kdBN,rnb1kb1r/ppp1q2p/4pp2/3p4/3P2nB/5N2/PPP2PPP/RN1QKB1R w KQkq - 2 8,f3e5 g4e5 d4e5 e7b4 b1d2 b4h4,2093,ga
C9lhK,8/2P1kpp1/1R2p2p/8/8/4nP2/3r2PP/5BK1 b - - 0 33,e7d7 b6c6 d7c6 c7c8q,2071,al en
2yKag,8/6p1/p2p3p/1p3k2/8/4KP1P/PP4P1/8 w - - 3 36,g2g4 f5g5 f3f4 g5h4 g4g5 h6g5,2070,en ve
7oJ8p,r5k1/pR4p1/1npb1q1p/3p4/3P2b1/2P2NP1/P1Q1P1BP/2B3K1 w - - 3 20,f3h4 g4c8 b7b6 a7b6,2037,ge
EiPoK,r6r/3pkp1p/p3pp2/1P1P4/7N/1P6/1P1b1PPP/R4RK1 b - - 0 18,a6b5 d5d6 e7d6 a1d1 d6c5 d1d2,2016,en fe
GCznZ,q3rk2/1p3ppB/p1pp3b/8/8/2B1n1Q1/PPP5/K6R b - - 11 33,a8d8 h1h6 g7h6 g3g7 f8e7 c3f6 e7d7 f6d8,2042,fe op sp
65z71,8/5pp1/5n1k/p3r3/Pp3R2/5K1P/1P3N2/8 b - - 2 42,f6d5 f2g4 h6g5 h3h4 g5h4 g4e5 d5f4 f3f4,2028,ab en ga
98T5f,8/8/7p/2q1p1pk/4P3/2rPNP1P/1Qp2KP1/2R5 w - - 6 34,g2g3 c3d3 c1e1 d3e3 e1e3 c2c1q,2016,al en
DZybR,2b3B1/6p1/3k1p1p/1p6/pP2PK1P/P7/6P1/8 b - - 0 48,c8e6 g8e6 d6e6 h4h5,2049,en ve
HGYL5,5r1k/6bp/p1pq4/2ppp3/5nQ1/3P1N2/PPP2PPP/1R2R1K1 w - - 0 20,g2g3 h7h5 g4h4 g7f6 g3f4 f6h4,2001,ge
BcYZc,6k1/4bppp/2Q1P3/8/3q1P2/6P1/1r1p2BP/3R3K b - - 0 28,f7e6 c6e8 e7f8 e8e6 g8h8 g2d5 d4d5 e6d5,2008,en ga sp
0l68G,6k1/7p/4N1pq/1pKpP3/r1b5/4R3/3Q3P/8 b - - 0 33,d5d4 e3f3 a4a8 d2h6,2053,ab en
JEGlg,r1b1q1k1/1P4pp/p2bp3/6r1/3P4/1Q3p2/PP2BPPP/R3R1K1 w - - 0 17,b7a8q g5g2 g1f1 g2g1 f1g1 e8g6 g1f1 g6g2,2019,al mt op
19PHc,r1br2k1/pp3pbp/3B1np1/q3n3/2B1P3/2N5/PP2QPPP/R2R2K1 w - - 0 15,d6e5 d8d1 a1d1 a5e5 d1d8 g7f8,2073,ve
6kyBJ,5rk1/1p3ppp/p1p5/QP1n4/P7/R3P1P1/2qr1PBP/5RK1 w - - 1 27,b5a6 b7b6 a5d2 c2d2,2068,ge
MgOC4,4rrk1/pp1b2b1/3p2pp/2qP4/5p2/2N1PN1P/P2BQKP1/2R4R w - - 2 24,h1e1 f4e3 d2e3 e8e3 e2e3 g7d4 e3d4 c5d4,2022,fe ga op
J1pzX,2Q5/8/7k/4K2p/1P6/2P3q1/8/8 w - - 15 52,e5f6 g3g7 f6e6 g7g4 e6d5 g4c8,2045,en sp
4IlAZ,4r1k1/6p1/p7/1pP1q3/1P2P1n1/P6R/3Q2PP/4R1K1 w - - 1 31,d2e2 e5d4 h3e3 e8e4 e1d1 d4e3,2005,ab en
JPuyC,Q2b4/6R1/4p3/5pR1/PP1p1q1k/3P4/2r4P/7K w - - 0 44,g5g3 f4f1 g3g1 c2h2 h1h2 f1h3,2067,al en mt op
74YSJ,8/1p4p1/pPp2kp1/2P2p2/3KP2P/6P1/1P6/8 w - - 1 35,e4e5 f6e6 b2b4 g6g5 h4g5 g7g6 d4d3 e6e5,2007,en ve
9n7Y6,8/5k1p/5p2/3NpPp1/4P1P1/3n2KP/8/8 b - - 7 45,d3e1 d5b4 f7g7 g3f2 e1c2 b4c2,2071,en ge
6UNW4,1k5r/2b3pp/p1n2p2/1p1Bp3/1P2P3/P2rBP1P/5PK1/2R4R b - - 0 21,c6e7 e3a7 b8c8 a7b6 e7d5 e4d5,2075,fe
Hr8zF,5r1k/4r1bp/2B3p1/1p3p2/2p4P/2P1BP2/1PK1NP2/7R w - - 6 27,e3c5 e7e2 c2d1 e2b2,2026,sp
BUpqW,rn1q1rk1/pp2ppbp/4b1P1/3nN3/3P4/4B3/PPQ2PP1/RN2KB1R b KQ - 0 13,d5e3 g6f7 f8f7 c2h7,2000,ab
LMpgM,2kr4/p1p2pp1/2p1bn2/7p/q1p1P3/3P3P/P2QBPP1/1K1R1R2 w - - 0 21,d2b2 c4c3 b2c3 a4a2 b1c1 a2e2 c3c2 e2c2,2043,al ga
5i2JH,8/8/3p1kpp/p1p1b3/Pp2P1PP/1P1P1KN1/2P5/8 w - - 0 39,h4h5 e5g3 f3g3 g6h5 g4h5 f6g5 g3f3 g5h5 f3f4 h5g6,2081,en ve
ABz3j,r5k1/1p4p1/3Nb2p/p2p1pq1/8/P2QP3/1P4PP/4R2K w - - 1 26,d6b7 g5e7 b7a5 a8a5,2098,en ge
M3MTK,5Q2/pp3p1k/6pP/1r6/8/1KP5/1P2q3/3R3R w - - 11 38,b3a4 e2c4 b2b4 b5a5 a4a5 c4a6,2003,al en fe mt op
4gyQS,3k1b1r/BR1n1ppp/p3rn2/3p4/8/6P1/q4PBP/3Q1RK1 b - - 3 21,f8c5 a7c5 d7c5 b7b8 d8e7 b8h8,2024,sp
8PFA4,rn2k2r/1b3ppp/p3p3/1pbnN3/3N1B2/5BPq/PPP2P1P/R2Q1RK1 w kq - 3 15,f3g2 h3g2 g1g2 d5f4 g2g1 f4h3,2071,ab al mt op
GHWnL,r2r1k2/3q1p1p/4pp2/p7/7P/1B3bR1/PPQ2P2/R3K3 b Q - 1 25,f3h5 c2c5 d7d6 c5h5,2046,ga
5RXrw,8/6p1/3k1pPp/2p1pP2/1pP1P2P/8/1PbK1N2/8 b - - 9 37,c2b1 b2b3 b1a2 d2c2,2053,en ve
1hs2B,2rqk2r/p2b1pp1/1b3n1p/3pp3/1P4P1/3P3P/P1Q1PPB1/RNB1K1NR w KQk - 1 14,c2d1 b6d4 c1e3 d4a1,2074,ge
0MbEu,r1r3k1/p2q2b1/3Pp1pp/pP2Pp2/2B4P/P4b2/1B1Q1PnR/2R2K2 w - - 2 25,h2g2 c8c4 c1c4 d7b5,2022,fe
AR3zl,2r3k1/5p1p/8/8/4P1P1/P1q2P2/2bR1Q1P/3K3R w - - 0 30,d2c2 c3a1 d1d2 c8c2 d2c2 a1a2 c2d1 a2f2,2034,ab al en sp
ATgvi,5rk1/2q3pp/4Rp1Q/3p4/np1P4/1K4RP/P4PP1/8 w - - 1 26,e6f6 c7c4 b3a4 f8a8 f6a6 a8a6 h6a6 c4a6,2061,en ga op
1hxUC,r1b1k2r/ppp2ppp/2n5/q2B4/8/2PQPN2/P4PP1/R3K2R b KQkq - 0 13,c8f5 d3f5 a5c3 e1e2 c3b2 f3d2,2062,ve
DrlcF,r4rk1/pNR2pp1/7p/8/1n2R3/6P1/P4PKP/8 b - - 0 24,b4a2 e4a4 a7a5 a4a2,2085,en ge
CkFX6,r3r2k/p3PQpp/1p5q/8/8/4b3/6PP/3R1R1K b - - 0 37,e3c5 f7e8 a8e8 d1d8 g7g5 d8e8 h8g7 e8g8 g7g8 e7e8q,2084,al fe op
GZnOo,2r5/5R2/4p2p/kpp3p1/3bB3/1P6/3NKBPP/r7 b - - 6 38,e6e5 f2d4 e5d4 f7a7 a5b4 a7a1,2013,sp
BFJbE,4n1k1/ppp1qr1p/3r1pp1/8/5N2/1Q6/PPP2P2/1K4RR b - - 7 26,d6b6 f4g6 b6b3 g6e7,2051,ab
6tHpn,r7/2pq3k/p2p2pP/1pnN1r2/6QP/8/PPPR4/2K3R1 b - - 4 25,f5f1 g1f1 d7g4 d5f6 h7h6 f6g4,2045,ga op
1uP1x,8/6kP/6P1/5K2/p2n4/8/3N4/8 w - - 3 60,f5g5 a4a3 h7h8q g7h8 g5f6 h8g8,2074,en ve
2nTsW,2kr2nr/pppb2bp/2np1pp1/3B4/4q3/2P1BN1P/PP3PP1/RN1Q1RK1 b - - 1 13,e4f5 g2g4 f5d5 d1d5,2013,ge
Hz8vo,3k4/3P4/p2R4/2p2P2/4K3/1r6/8/8 b - - 1 46,b3b7 f5f6 b7d7 f6f7 d7d6 f7f8q,2015,en fe
Ae6iz,rn5R/pp1p1pp1/4q1kP/8/3p1P2/5K2/PQ5P/8 b - - 2 29,g7h6 b2g2 g6f6 h8h6 f6e7 h6e6,2071,al en sp
It5T4,7k/6bp/3r4/p7/2P1pP2/P3Kb2/1P3P2/RQ6 w - - 0 33,b1c2 g7d4 e3d2 d4b2 d2e1 b2a1,2066,ab en
4V89k,4r2k/p3r1p1/bp3pQp/3p4/3P1qPP/1P3PN1/P1RR1K2/8 b - - 14 31,e7e3 g6g7 h8g7 g3h5 g7g8 h5f4,2001,al ga op
EaGkb,7Q/1R6/3p2pp/q1bPrpk1/2P1p3/8/P4PPP/2R3K1 w - - 9 38,h2h4 g5h5 h8f6 c5f2 g1f2 a5d2,2078,al en op ve
0aNVR,r5k1/p1q2b1r/3p2pQ/1ppPp1B1/2P5/1P3R1P/P7/5RK1 w - - 0 32,f3f7 c7f7 f1f7 h7h6,2005,ge
7h0zn,R7/8/2p3p1/p1N1pk2/1n1p4/3P1P2/r4P2/1K6 b - - 0 35,f5f4 a8f8 f4g5 c5e6 g5h6 f8h8,2017,en mt
HBegS,r1bq1rk1/ppp1p1b1/3p4/3Pp1Q1/2P1P3/2N3P1/PP4PP/R4RK1 b - - 0 18,e7e6 f1f8 d8f8 a1f1 f8e8 c3b5,2091,fe
79VdJ,6q1/kbp3P1/pp5B/8/4p3/3P1K2/P5Q1/8 w - - 0 39,d3e4 b7e4 f3e4 g8a8 e4f4 a8g2,2001,al en op sp
BafSt,r1b2r2/p2pkNR1/3Npp2/1p2P3/3n3P/2q5/R1P2P2/3Q1K2 b - - 0 24,c3h3 f1g1 d4f3 d1f3 h3f3 f7g5 e7d8 g5f3,2046,ab al op ve
JUXsg,1rb1kbnr/3p2pp/p3P1q1/1ppQ1p2/B7/8/PPP2PPP/RNB2RK1 b k - 0 12,b5a4 e6d7 c8d7 d5e5 e8f7 e5b8,2017,ga
7PYj9,4r1k1/p1R2ppp/3p4/4r3/7P/2bPB3/b1P1BPP1/5K1R b - - 1 19,c3d4 e3d4 e5e2 d4e3 e2c2 c7c2,2081,ge
2gdPv,r1b2r1k/1pb3pp/2p2B2/7N/qpQ2P2/7P/6P1/2R1R2K b - - 0 29,g7f6 c4f7 f8f7 e1e8 f7f8 e8f8,2040,mt op
FnRaW,2Q1kr2/p1pp2pp/1pnbpq2/8/6p1/2N2P2/PPbP2PP/R1B1R1K1 b - - 1 15,e8e7 c3d5 e7f7 c8d7 c6e7 d5f6,2020,al fe ga
FwZwO,2k2r2/1p6/1Pp5/5rp1/8/6RP/6P1/3R2K1 b - - 0 33,f5b5 g3a3 c8b8 d1a1 b5b6 a3a8 b8c7 a8f8,2008,en sp
Ldmqo,rn1qkbnr/pb2pppp/1p6/3N4/2p5/6P1/PP2PPBP/R1BQK1NR b KQkq - 0 7,e7e6 d5f6 g8f6 d1d8 e8d8 g2b7,2053,ab
BYOT4,8/8/2p5/P2k4/3P4/3K1p2/8/8 b - - 0 48,c6c5 a5a6 c5c4 d3e3 d5c6 d4d5 c6b6 d5d6 c4c3 d6d7,2089,en ve
AhjNf,r1b2rk1/p1p2ppp/2pp4/2b2P2/4PBQ1/1BN5/PPP2qPP/R6K b - - 1 15,c5e3 f4g3 f2d2 a1d1,2048,ge
EYndo,1k4rr/p1q5/P3Qp2/2P3p1/3P4/4B1n1/7P/3RR1K1 w - - 0 31,h2g3 c7g3 g1f1 g3f3 e3f2 h8h1,2046,mt
8jfO4,5r1k/p2Q2pp/8/2PP4/2KP4/4Rp2/q7/4R3 w - - 4 36,c4b4 f8b8 d7b5 a2b2 e3b3 b8b5 b4b5 b2b3,2091,al en fe
Fre5N,2k4r/2pr4/pqR1Qp2/7p/8/1P1P4/6PP/5B1K b - - 2 27,b6d4 c6a6 d4d5 e6d5 d7d5 a6a8 c8d7 a8h8,2024,en sp
I2LdJ,r3k2r/ppq2pp1/n1p2bp1/4p3/5B2/5N2/PPPQ1PPP/3RR1K1 b kq - 1 16,a8d8 f4e5 d8d2 e5c7,2046,ab
6J5QF,rn5k/pb2q1pp/1p1b1r2/1P3pN1/P1B1pp1Q/2P1P3/1B4PP/R3K2R b KQ - 1 18,f6h6 g5f7 e7f7 h4h6,2013,ga
7DzmT,3b4/4k2p/b5p1/2pB1p2/p2p1P2/P2P2P1/1P3B1P/6K1 w - - 1 42,d5c4 a6c4 d3c4 d8a5,2001,en ve
4rCrV,3r2k1/p5p1/4qp1p/3p3R/3P4/1P3QP1/P4PKP/8 w - - 2 33,h2h4 g7g6 h5h6 g8g7 h6g6 g7g6,2024,en ge
JgaFp,4R2N/6p1/4kp1p/3q4/3P4/4P2P/5PPK/2r5 b - - 10 50,e6f5 g2g4 f5g5 f2f4 g5h4 h8g6,2018,en mt
3oGUJ,5rk1/pp3ppp/2pp4/4r3/4Pp1q/1BPP1P2/PP4Q1/R3R1K1 w - - 1 22,g1f1 e5g5 g2f2 h4h3 f1e2 g5g2,2028,fe
2d6oz,6k1/p5rp/1p3p2/3R4/2R5/5Nr1/P7/7K b - - 0 37,g3f3 d5d8 g8f7 d8d7 f7e6 d7g7,2099,al en sp
36xkU,r2r2k1/pp1P2pp/4bp2/8/N1q5/2P3QP/5PP1/R2R2K1 b - - 0 25,d8d7 d1d7 e6d7 a4b6 a7b6 a1a8,2021,ab
4pDEm,4Q3/pq3rkp/1p4p1/2p3P1/3rRP2/1P6/PB4K1/8 b - - 11 40,f7f4 b2d4 c5d4 e8e5 g7g8 e5f4,2054,en ga
Fjs2Z,1B6/4b3/1p4p1/p2p1k1p/1P3P1P/P4KP1/8/8 w - - 0 34,b8c7 a5b4 a3b4 b6b5,2004,en ve
8mHje,2r3k1/pq3pp1/4rb1p/3b4/2pP4/Q1R1PN2/P3BPPP/5RK1 w - - 2 27,f1c1 e6a6 a3b3 c4b3 c3c8 g8h7,2070,ge ve
5BZcs,5k2/p6R/4K3/7p/4N3/4n3/PP3r2/8 b - - 7 33,f2e2 h7f7 f8e8 e4d6 e8d8 f7d7,2039,en mt
ApQXP,1r4k1/6bp/r3p1p1/q1pQPp2/5B2/P4P1B/1P5P/1K2R1R1 w - - 0 24,d5d3 c5c4 d3c4 a5a3,2089,al fe
Lkcab,8/1p4k1/p1bBr2r/3pP3/1P4K1/P7/2R5/5R2 w - - 5 37,g4f5 e6d6 e5d6 h6f6 f5e5 f6f1,2010,en op sp
8Mm1f,8/pp1r1nk1/4b1pp/4Pp2/1Q1N3R/8/P1q2PPK/8 b - - 5 33,c2c4 d4f5 g6f5 h4c4,2027,ab
E8NWb,2kr2n1/pbp2p2/1ppbp1p1/8/7q/1P1P1P2/PBPNPR1P/R2Q2K1 w - - 0 14,d1f1 h4g5 g1h1 g5d2,2002,ga
0ceQm,k2r3r/pR1b4/2nNp3/q3Pp1p/3p1P1Q/P1p5/2P3PP/R1B3K1 b - - 1 22,a5d5 b7b5 d5b5 d6b5,2075,ge
9h57P,3r2k1/R4R2/8/nB3pp1/8/2b2PB1/r4P1P/2K5 w - - 0 34,f7f5 a5b3 c1b1 a2b2,2063,mt
C7ZVe,r1b1k2r/p1p1q1pp/2n1p3/2p3N1/8/2P2Q2/P4PPP/R3R1K1 b kq - 3 16,c8d7 e1e6 d7e6 f3c6 e7d7 c6a8,2067,al fe ga
J70rY,2kr3r/ppqb3p/2nb4/3Qp3/6p1/2P3B1/PP1N1PPP/RN2R1K1 w - - 1 16,b1a3 d6a3 b2a3 d7f5 d5c4 d8d2,2044,ab sp
3IZ9K,8/2k5/R7/1p6/1PpK2r1/P7/8/8 w - - 0 49,d4c5 c4c3 a6c6 c7b7,2041,en ve
6KMsi,4r2k/6p1/p6p/1b2p1q1/1PN1Q2P/8/6P1/5RK1 b - - 0 28,g5g3 f1f3 g3f3 g2f3 b5c4 e4c4,2010,en ge
Iioho,R7/1Rp2kp1/4p1n1/1P2p1P1/3pBn2/1q1P1N2/4PP2/3K4 w - - 4 37,d1c1 f4e2 c1d2 b3b2 d2e1 b2c1 e1e2 g6f4,2048,mt op
5fErM,5rk1/p7/2b1pqP1/1p5R/3p4/6QP/PPPB2P1/6K1 w - - 2 29,d2h6 f6f1 g1h2 c6g2 g3g2 f8f2,2063,en fe op
FiF8J,3k3r/1bpp2pp/p7/1Pb5/4PQ2/1P1P4/1q4PP/R4R1K b - - 2 20,a6b5 f4g5 c5e7 g5b5 b7c8 a1a8,2020,ga sp
DRwRN,N5r1/1p3k2/p1pb3p/5p2/3PpPq1/2P5/PP3QP1/R4RK1 w - - 1 26,g2g3 g4h3 f2h2 g8g3 g1h1 h3g4,2092,ab
1A90l,4b3/8/6p1/4N1K1/7P/2k5/8/8 b - - 1 55,e8a4 e5g6 a4d1 g6e5 d1e2 e5g4 c3d4 h4h5,2076,en ve
AvxqY,r7/1p3pk1/p1pb1q2/3p1p1Q/3P2P1/P1N2P2/1PP4P/4R1K1 w - - 1 23,g4g5 f6d4 g1g2 a8h8 h5h8 g7h8,2005,en ge
MUnqh,4r2k/5ppp/2QR4/5q2/P3r1n1/1P2B3/2P2PPP/4R1K1 w - - 1 27,d6d5 f5f2 e3f2 e4e1 f2e1 e8e1,2054,mt op
LBk96,8/8/8/6P1/4Np2/1Kpk1P2/3b4/8 b - - 1 58,c3c2 e4c5 d3d4 b3c2,2142,al en
A58aq,1rr4k/1b3Bp1/p6p/1p6/5P2/P3Q1P1/1b3P1P/4R1K1 w - - 0 26,e1e2 c8c1 e2e1 c1e1 e3e1 b8c8,2192,ve
7gAUw,2k4r/1pp2pp1/p4n2/P3n2p/q7/4B1PP/1P3PBK/2RR4 b - - 1 20,h8d8 c1c7 c8c7 e3b6 c7c8 d1d8,2154,al mt op
MTKMV,8/p7/1p6/1Pp5/3n2p1/1PK1k3/2P2R1P/8 w - - 8 47,f2g2 d4e2 c3c4 e3f3 g2g4 f3g4,2151,en ge
BjrFy,r4rk1/p1pnqp1p/1p1p2p1/3p4/3B1P2/2P2Q2/P1PK3P/5BR1 b - - 3 17,f7f5 f3d5 e7f7 f1c4 f7d5 c4d5 f8f7 d5a8,2152,ga
Ie0C4,3r2k1/pp2r3/2pNn2p/5pp1/1P2p1b1/1BP2pB1/P4P2/3RR1K1 b - - 2 25,g8g7 b3e6 e7e6 d6f5 g4f5 d1d8,2127,ab
AhjiB,8/2p2pbp/1p1pp1p1/1q6/1P1P1k2/R1P2NP1/5P1P/R5K1 b - - 0 22,f4f5 a3a5 b6a5 a1a5 c7c6 c3c4,2142,en fe op
7hCXu,8/3k2R1/p1p4r/1p1rP3/3PK1P1/P7/1P4P1/8 b - - 11 39,d7e6 g7c7 c6c5 c7c6 e6e7 c6h6,2176,en sp
E6sa5,r1b1kq2/pppp3p/6p1/2b1N2Q/2B5/8/PPPP1nPP/RNB2RK1 w q - 0 11,h5h7 f2d3 f1f2 f8f2 g1h1 f2e1,2199,ab gr mt
FvYeu,r2q2k1/5pb1/4p1pp/8/7Q/8/1p3PPP/3R2K1 w - - 0 34,d1d8 g8h7 d8d1 a8a1,2105,en ve
EY7Yh,2rqr1k1/p2n1p1p/Q5p1/2nP4/8/5NN1/PP3PPP/R3R1K1 w - - 3 21,a6a7 e8e1 a1e1 c8a8 a7a8 d8a8,2157,ge
HS62h,7k/pb4pp/4Q3/1p2P3/2p1p2P/2P1q1K1/PP6/5R2 w - - 0 27,g3g4 h7h5 g4h5 e3e2 e6g4 e2f1,2109,al en ga
2ddDw,r1b2r1k/pp5p/2pp1q2/5p1Q/5N2/3B1P2/PPP2PP1/2K1R3 b - - 3 19,c8d7 e1e7 f6e7 f4g6 h8g7 g6e7,2164,al fe op
EujWF,1r4k1/p1q2pp1/5b2/7R/4Q3/2P4P/P4P2/6K1 b - - 3 28,c7c3 e4h7 g8f8 h7h8 f8e7 h8b8 c3e1 g1g2 e1e4 g2h2,2112,en sp ve
JPohk,1r3k2/p4pqp/3p2p1/3N4/b3PP2/1N1P2Q1/P1P3PP/7K w - - 4 25,f4f5 g7a1 b3a1 b8b1 g3e1 b1e1,2167,en gr mt op
EovZE,r1bq1rk1/p4pp1/1nQ4p/3pP3/Np5P/3BPP2/PP4P1/2KR3R w - - 1 19,a4c5 c8d7 c6d6 a8c8 c1b1 c8c6 c5d7 c6d6 d7f8 d6c6,2103,ge ve
LoAqE,r1b2rk1/pp4pp/2p1pp2/4B3/1PqPB1Q1/P3P3/5PPP/R3K2R w KQ - 1 18,g4e2 c4c3 e1d1 c3a1 d1c2 a1a2,2171,ga
HbgdU,3r3k/1p4q1/p1n5/P1N2p2/1P4pp/3P1P2/6KB/3BQ3 w - - 0 35,h2f4 g4f3 g2f3 g7g4 f3e3 d8e8 c5e4 g4h3,2176,ab al
GtYaN,3rnrk1/2q2pbp/2p2nbB/pp2pNQ1/8/2N3P1/PPP3BP/R4RK1 b - - 5 21,g7h6 f5h6 g8g7 f1f6 e8f6 h6f5,2178,ab fe
GaqcW,5rk1/pp4pp/2n1p2r/3p3q/3P4/P3P1P1/1PR1NPP1/3Q1RK1 w - - 3 21,f2f3 f8f3 f1f3 h5h1 g1f2 h1d1,2198,op sp
3V6jO,5rk1/p3Rr1p/6p1/2pp4/P7/1P5Q/2Pq2PP/4R1K1 w - - 3 27,h3e6 d2f2 g1h1 f2e1 e6e1 f7f1 e1f1 f8f1,2169,en ga gr mt op
6wH3B,4r1k1/pb3ppp/1p4q1/8/1NpP4/2P2N2/PP2n1B1/R1B1QK2 w - - 2 29,e1f2 e2g3 f1g1 e8e2 d4d5 e2f2,2182,ge
Cksqg,r4rk1/pp3ppp/2b1p3/3q2B1/3bN3/6QP/PPP1R1P1/R6K b - - 3 21,d4b2 g5f6 b2f6 e4f6 g8h8 f6d5,2134,fe
JRdBF,4Qrk1/6p1/8/1p4pp/1PbN4/P3PPKP/8/3r4 w - - 3 49,e8h5 c4f7 h5g5 d1g1 g3h4 g1g5,2135,en sp
9Hb9B,2kr4/ppp3pp/2n4n/6b1/5B2/2N2QP1/PPP4P/2K1qB1R w - - 1 16,c3d1 g5f4 g3f4 e1d2 c1b1 d2d1 f3d1 d8d1,2102,al gr mt
4YYn4,5k2/1b4P1/5P2/5K1p/8/8/8/8 b - - 0 64,f8g8 f5e6 h5h4 f6f7 g8g7 e6e7,2195,en ve
DSUrF,r1b1k2r/pp2nppp/nqpb4/3p4/3P4/P1NB1Q1P/1PP1NPP1/R1B1K2R b KQkq - 0 9,a6c7 c3a4 b6a5 c1d2 a5a4 b2b3 a4a6 d3a6,2152,ge op ve
Go8qb,2r1k2r/1p1bnpp1/p1n1p3/2Q1P3/qPNp4/2P2NPp/P4P1P/R1B1K2R b KQk - 4 17,c6b4 c4d6 e8f8 c5b4 a4b4 c3b4,2176,ga
6LCCD,3r2k1/1p3ppp/8/2P5/QPq5/3nPN2/R3KPPP/8 w - - 12 24,a2c2 d3f4 e2e1 f4g2,2111,ab en mt
LL8tR,5r2/ppp1n1bk/3p1qpp/8/3P1P2/3BP1N1/PP1Q2K1/7R b - - 0 22,a7a6 g3e4 f6f5 e4g5 h7g8 d3f5,2185,ab fe
1hiyu,r3r1k1/1Q3ppp/2p2nn1/3p4/1B6/pP1BPP2/1qP2P1P/3R2RK w - - 1 24,d1a1 a8b8 b7c6 b8b4,2188,sp
IJ3sO,5rk1/pp2p3/4P1pp/2pPn3/2P2qp1/2Qb2N1/PP1N2PP/4R1K1 w - - 7 30,e1e5 f4f2 g1h1 d3f1 d2f1 f2f1 g3f1 f8f1,2180,gr mt op
83lAT,4rr1k/pp6/2p1p1Rp/2Pp4/1P1P1R2/P6q/4Q2P/7K b - - 0 33,h8h7 g6g3 f8f4 g3h3,2193,en ge
AgxAV,1r4k1/r4ppp/7q/3QP3/pB6/P3n1R1/6PP/5RK1 w - - 1 28,d5d2 h6h2 g1h2 e3f1 h2g1 f1d2,2100,al ga op
FQZkY,3r1rk1/1b4p1/p1n4p/1p2Pp2/3P2q1/2P1BNP1/P3B2P/R2Q1R1K w - - 0 24,f3h4 c6d4 h4f3 d4f3 e2f3 d8d1,2118,ab fe
ERLxl,rn1q1bnr/1bp1k2p/p7/1p4BQ/3PP3/2N5/PP3P1P/R3K3 b Q - 4 16,g8f6 g5f6 e7f6 h5h4 f6g7 h4d8,2169,al sp
5yHz1,8/8/kp3B1p/3Q4/3P1bP1/1P6/r2q2PP/5RK1 w - - 9 37,b3b4 d2f2 f1f2 a2a1 f2f1 f4e3 g1h1 a1f1,2137,al en gr mt op
6buZN,1R3bk1/P1p1q3/3p4/3Pp3/4P3/5ppP/R7/6K1 b - - 0 43,f3f2 g1g2 e7h4 b8f8 g8f8 a7a8q,2135,al en ve
GbCf7,2r1k1r1/pR3p1p/4p2p/3pPn2/1B6/7R/q1P2PP1/3QK1N1 w - - 3 20,g1e2 a2a6 h3b3 a6b7,2107,ge
1qo3c,r5k1/pp4pp/2pqb3/3p4/P3p3/1PN1PnPP/1QP5/R3NBK1 w - - 1 19,e1f3 d6g3 g1h1 e4f3 c3e2 f3e2,2133,ga
164Ue,Q7/5ppk/7p/8/6q1/6P1/5b1K/1R6 w - - 2 33,a8g2 g4h5 g2h3 f2g3 h2g3 h5g6,2149,al en fe op
HGGgR,8/4k3/7R/3pp3/1p6/1PbK4/r7/1R6 w - - 2 46,b1g1 e5e4 d3e3 c3d2 e3d4 d2h6,2125,en sp
D0Bmv,3r1r1k/p1p2Qpp/2p5/q7/2B1R3/8/PPP2PPP/2K1R3 w - - 1 21,e4e8 a5d2 c1b1 d2d1 e1d1 d8d1,2173,gr mt op
HgzAY,r6k/p4Q1p/bp5q/2Pp1p2/3P1N2/2p2P2/P4KPP/4R3 b - - 0 33,h6f4 f7f6 h8g8 e1e7 f4d2 f2g3,2129,en ve
IonZT,rnbqkb1r/5ppp/p2p4/1pn1p3/1N6/3BBN2/PPP2PPP/R2QK2R b KQkq - 3 10,e5e4 d3e4 c5e4 d1d5 e4f6 d5a8,2115,ga ge op
HlPTU,8/1k5p/4b2P/3n1p2/1B6/2K2P2/r1P1N3/2R5 w - - 2 39,c3b3 d5f4 c2c4 a2e2,2104,ab en
Bczyb,2r3k1/5pbp/Q5p1/4p2n/1p2P3/5PP1/PP3q1P/K2R3R b - - 0 31,c8c2 d1d8 g7f8 a6d6 f2c5 d8f8 g8g7 d6c5,2106,fe
3tjfA,3r4/1p2kn1p/pqpb4/6p1/4B2B/2Q1P3/PP4PP/2K2R2 b - - 1 28,d6e5 h4g5 e7e8 g5d8,2168,sp
Kr1qG,k4r2/Pp3r2/3n3p/1Nbpq1p1/3N2Q1/2P1P3/1P4PP/R3R1K1 w - - 3 29,d4e6 e5e3 e1e3 c5e3 g1h1 f7f1 a1f1 f8f1,2184,gr mt op
EoNHo,r5k1/p1p3pp/3p1q2/2p5/2n1pPQ1/2P1P2P/P6K/R5R1 b - - 3 30,f6c3 a1c1 c3b2 g1g2,2174,en ve
K2Vx9,2r2rk1/1p1n1ppp/pq2p3/3pP3/5P2/P1PQ4/1P2N1PP/R4R1K b - - 2 17,b6b2 f1b1 d7c5 d3d1 b2a1 b1a1,2121,ge
LWxPW,r1bq1rk1/pppp1pp1/8/2b1N1P1/2BnP1n1/2N5/PPP2PP1/R2QK2R b KQ - 0 10,d8g5 c4f7 f8f7 h1h8 g8h8 e5f7 h8g8 f7g5,2128,al ga op
3Jyhe,2kr1q1r/1p4p1/p1Bb1n2/7p/1Q1p1B2/6PP/PP3P2/2R1R1K1 b - - 2 22,d6b4 c6d7 c8d7 c1c7,2137,ab al mt op
FnH3f,Q2k3r/p2n2p1/6b1/8/P2r1qPp/2NP1B2/2P4P/R4K2 b - - 2 27,d7b8 c3e2 g6e4 e2f4 e4a8 f4e6,2165,fe ga
Jnz1G,3r2k1/1p2r1p1/pRnqpp1p/P7/3P1P2/3N3P/1P2Q1P1/3R3K b - - 8 27,d6d4 b6c6 b7c6 d3f2 d4f4 d1d8,2150,ab op sp
J800C,r1k3nr/ppp1b2p/3q4/3R2p1/3Q4/1P6/P1P2PPP/3R2K1 b - - 2 23,d6f6 d5d8 e7d8 d4d7 c8b8 d7d8 f6d8 d1d8,2126,al gr mt op
5Gt4A,4r1k1/3b3p/6pB/3P4/Pp2p3/1P4qP/3Q2P1/4R1K1 w - - 1 34,d2d4 g3e1 g1h2 e1c3,2197,en ve
80ZHi,r3r1k1/ppR2ppp/1q6/3pp1b1/3P4/P3P2P/1P1Q1PPB/5RK1 w - - 0 22,c7d7 b6c6 d7f7 g8f7,2103,ge
FtVUK,r6k/p1q4p/b1p1R1B1/7Q/6p1/2P4P/P1PB1r1b/R6K b - - 1 24,f2d2 g6h7 c7h7 e6h6,2160,fe op
D24nO,1q2r1k1/1p3p2/pB4p1/3P3p/N5n1/P2Q1Nb1/1P5P/2R3K1 w - - 0 30,d3d2 g3f4 d2d3 f4c1,2136,sp
2pEgX,6k1/p1p3pp/1n4q1/8/6n1/2PpQ3/PP4PP/RN5K w - - 1 23,e3f3 g6h6 f3g4 h6c1 g4d1 c1d1,2196,en gr mt op
2DDY2,8/2B2k2/p6p/3KPP2/1p6/4n3/7P/8 w - - 3 46,d5e4 b4b3 e5e6 f7e7 f5f6 e7e6 e4e3 b3b2,2190,en op ve
35rYo,r2q1rk1/pQ2bppp/4pn2/2np1b2/2PN1B2/2N3P1/PP2PPBP/R3K2R w KQ - 1 11,b7b5 a7a6 b5c6 a8c8,2126,ge
9bMHE,1q2r1k1/p1pn1ppp/b4n2/3P4/2PP1Q2/2N2N2/Pr2BKPP/RR6 w - - 11 16,b1b2 b8b2 f4c1 b2c3 c1c3 f6e4 f2g1 e4c3,2111,al ga
CLMb9,r4rk1/4qpb1/3N3p/2Q3p1/4n3/pP4B1/P1P2PPP/2KR3R w - - 0 20,h1e1 g7b2 c1b1 e4d2 d1d2 e7e1 d2d1 e1d1,2120,ab al ga mt
Fl91j,1r3k2/pb3qbQ/1p1p4/2pN1pp1/2P5/P3P3/6P1/1R3RK1 b - - 3 31,f5f4 d5f4 g5f4 f1f4,2127,fe
Iyz1a,4rr1k/1pb3pp/p1q1pn2/2p2P2/3pP2Q/3P3B/2PB3P/R4RK1 b - - 2 24,c6d6 e4e5 d6e5 d2f4 e5d5 f4c7,2194,sp
ElbUc,4rr1k/p1p3pp/8/2b5/2Q5/2N1N1Pb/PP2Pq1P/R1BR3K w - - 6 23,c3e4 h3g2 e3g2 f2f1 d1f1 f8f1,2135,gr mt op
0Uwk5,3rR3/pp3ppk/7p/q2r4/6PP/P7/1P2QP2/5K1R w - - 4 26,e2e4 f7f5 e8d8 f5e4 d8d5 a5d5,2117,en ve
KlBif,r4rk1/pp1bbppp/2n1p3/3q4/Q2P4/4BN2/PP2BPPP/3R1RK1 w - - 4 14,a2a3 c6b4 a4b4 e7b4,2103,ge
EqRZI,r2qrb2/2p2p1k/pn1p3p/1p2PN2/4B2N/1Pp3Q1/P4PPP/R5K1 b - - 0 22,d8g5 f5h6 h7h6 h4f5,2158,ab al op
Kll3r,1k3r2/ppb5/4p3/4q3/2p3R1/2P5/PP4PP/1R1Q3K w - - 2 31,g4g3 f8h8 d1f3 e5g3 f3g3 c7g3,2173,en fe
LWCtJ,3r1rk1/1p3p1p/6p1/p1pnq3/P3N3/5Q1P/1P4P1/3RR2K b - - 3 28,f8e8 d1d5 d8d5 e4f6 e5f6 e1e8,2103,ab al ga op sp
60v3w,8/2k3b1/1qNp3p/5p2/Q7/8/P2prPPP/5RK1 w - - 3 32,c6b4 b6f2 f1f2 e2e1 f2f1 g7d4 g1h1 e1f1,2102,al en fe gr mt op
GjYZr,8/8/3k4/2p4P/1p6/pK4P1/6P1/8 b - - 0 60,d6d5 h5h6 c5c4 b3a2 c4c3 a2b3 c3c2 b3c2,2199,en ve
ByZrQ,r4rk1/2Rnbppp/1p2p3/3pP3/qP1P1P2/8/1B1NQ1PP/5RK1 b - - 0 19,e7b4 f1a1 a4a1 b2a1 a8a1 d2f1,2138,ge ve
87uU1,2r1r1k1/5p1p/6p1/2q5/3N4/2P3QP/1PB1bRP1/6K1 b - - 0 31,e2b5 f2f5 c5a7 f5b5 a7a1 g1h2,2130,fe sp ve
B44NZ,5r1k/pp4pp/2n1Q3/2P5/8/2P1N3/P2q1rPP/4RRK1 w - - 4 26,e6d6 f2f1 e3f1 d2f2 g1h1 f2f1 e1f1 f8f1,2108,al ga gr mt
3p2aj,r3k2r/pp1bbppp/4p3/3pP3/8/3B2P1/qBR2P1P/3Q1RK1 b kq - 1 17,a8c8 c2c8 d7c8 d1c2 c8d7 f1a1 a2a1 b2a1,2198,ge
4ECEO,r4rk1/2q2pp1/pnnpP3/1pp2Q2/2Pb1B2/P2P3N/R5PP/1N3R1K b - - 5 20,c6e7 e6f7 f8f7 f5f7 g8f7 f4d6,2179,ab op
CyY4L,8/7r/4B3/5R2/2P1P1k1/4Kp1r/1P6/8 b - - 7 43,f3f2 f5f3 g4g5 e6h3 h7h3 e3f2,2130,ab en sp
L2sG5,r1bq1rk1/p1p3pp/2nN1p2/3Q2B1/8/5N2/PP3PPP/4R1K1 b - - 1 19,g8h8 d6f7 f8f7 d5d8 c6d8 e1e8 f7f8 e8f8,2135,ab al ga gr mt op
C2fxU,2rqkb1r/Q5p1/2ppp2p/4p3/4n3/2P5/PP1P1PPP/RNB1K2R w KQk - 0 13,e1g1 e4c5 b2b4 c8a8 a7a8 d8a8,2139,ge
1TDYP,4r2k/p1p3p1/2pp4/8/2P2Pb1/2P2N2/P1Q1qPPP/2K4R w - - 0 21,h1e1 e2e1 f3e1 e8e1 c1b2 e1e2,2104,en fe
1f713,r2q1r2/2p2pk1/p2p2pR/1p6/4PPP1/2P1B3/P1P1K1P1/7R b - - 2 24,d8e7 e3d4 f7f6 h6h7 g7g8 h7e7,2130,en sp
BInB4,7k/p4Rrp/1p2nQ2/8/7K/5PP1/PP5P/5q2 b - - 4 30,f1g2 f6g7 e6g7 f7f8,2195,en gr mt op
4QQ3j,8/8/8/3NP3/2pk3P/pb6/8/1K6 w - - 5 57,e5e6 d4d5 e6e7 b3a4,2107,en ve
0kauS,8/6bp/2k3p1/3pp3/N2P3P/4PKP1/8/8 w - - 0 43,d4e5 g7e5 e3e4 c6b5 a4c3 e5c3,2136,en ge
7qkCk,5k2/3n1r2/1pQPr2p/p5p1/3Bpq2/7P/P4Pp1/R3R1K1 b - - 3 37,e6d6 c6a8 f8e7 e1e4 f4e4 a8e4,2172,ga
8sEbV,8/2r3kp/Q4pp1/2P5/1P2q3/7P/P3p1P1/4R2K w - - 2 36,b4b5 c7d7 a6c6 e4c6 b5c6 d7d1 h1g1 d1e1,2191,en fe
DjziY,3r3r/p1k1q2p/3p2p1/PRn5/4PP2/2P1Q3/2P3PP/1R4K1 b - - 2 24,a7a6 e3c5 d6c5 b5b7 c7c8 b7e7,2115,op sp
7YZF2,2q1r1k1/5ppp/2pB2n1/1p6/3P4/1Q2R3/rP4PP/5RK1 b - - 5 28,e8e3 b3f7 g8h8 d6f8 c8f8 f7f8 g6f8 f1f8,2146,ga gr mt
EwRlm,r1q2r1k/p3Q3/1pp3pp/3p2R1/8/2N3P1/PPP2P1K/1R3b2 w - - 2 30,b1f1 h6g5 h2g2 h8g8,2169,ve
BYNZz,r3k2r/ppp2ppp/8/2bB1b2/3Nn2q/2Pn4/PPQ2PPP/RNB1R1K1 w kq - 1 13,d5e4 d3e1 d4f5 e1c2 f5h4 c2a1,2110,ge
4VtQv,3r2k1/5pbp/2q3p1/3np3/p6N/Pn2BPP1/1P2Q1KP/1R2R3 w - - 2 27,e1d1 d5e3 e2e3 d8d1 b1d1 c6c2,2180,ab
0uzyO,1n2r1k1/1p2Pp1p/6p1/1q6/8/2Qn1N1P/5PP1/3R2K1 b - - 1 26,b5b4 c3b4 d3b4 d1d8,2132,fe
BHKcp,r5rk/5p1p/p3bp2/8/2p2Q1N/1P1q3P/P5P1/R1R3K1 b - - 3 26,e6h3 f4f6 g8g7 c1c3 d3d7 c3h3,2178,sp
MiZLD,5r1k/6pp/p7/Q2Rp1q1/4P3/1P3P2/P5PP/2r3RK w - - 9 30,d5e5 g5e3 g1c1 e3c1 a5e1 c1e1,2120,en gr mt
9SmpU,8/8/5p1p/1b2pPpP/3pP1P1/k2P4/3K4/3B4 w - - 14 61,d1c2 b5a4 c2a4 a3a4 d2c2 a4a3,2128,en ve
Dkxal,rn2kb1r/ppp1pppp/5n2/8/3N4/2P3NP/PP1P1Pq1/R1BQK2R b KQkq - 1 10,b8d7 d4f3 f6e4 h1h2 e4f2 h2g2,2156,ge
1EU0K,3r2k1/1b1P1p2/p3rPp1/2p3Bp/4q3/P5Q1/6PP/3RR1K1 b - - 2 29,e4c4 e1e6 c4e6 g3c7 e6e4 c7d8,2123,ga
FMOUV,4r1k1/p4pbp/3p1np1/2pP2BP/1pP2N2/qP2n3/P2R1Q2/1K3R2 w - - 1 27,f1e1 f6e4 e1e3 e4d2 f2d2 e8e3,2137,ab ga
CKikV,7k/1p3q1p/2p5/2bp4/7Q/1BP2r2/PP1n1RPP/4R1K1 w - - 0 30,h4d8 f7f8 d8f8 f3f8,2164,fe ve
E9GQI,3kr3/3b1R2/1p5q/pPpQ4/3P4/8/1P3NK1/8 b - - 0 44,e8g8 g2f3 h6e6 f7d7 e6d7 d5g8,2152,ab al en fe sp ve
Dz0rn,8/p2kp2Q/p5p1/8/1P2P3/P1q2P2/2Pr2PP/R5K1 w - - 1 28,a1c1 c3d4 g1h1 d2d1 c1d1 d4d1,2149,en gr mt
1eu8L,2qk1b1r/pr1n1Qpp/1p2p3/2p1P3/2pP4/2N1P1P1/PP5P/R1B2RK1 w - - 1 15,e3e4 d7f6 f7b7 c8b7,2157,ge
2vmXo,r1q2b1r/pp5p/5kp1/2p2p2/1nQ5/3PB3/PPP2PPP/R4RK1 b - - 3 18,c8e6 c4c3 f6f7 c3h8,2175,sp
L9Umr,3br1k1/R4ppp/8/2p2N2/4n2B/5Q2/2P2PPP/4qBK1 w - - 1 25,a7f7 e1f1 g1f1 e4d2 f1g1 e8e1,2102,al ga gr mt op
CHMQr,1r2r1k1/pp4b1/3p2pp/1P1Ppb2/q3N3/B2Q1P2/6PP/R4RK1 b - - 0 21,b8d8 a3c5 f5e4 f3e4 a4a1 f1a1,2194,ge
8PBUp,1rb2rk1/4qppp/2nb1n2/2p3R1/R7/2NP1N2/2PQ1PPP/2B3K1 b - - 9 20,h7h6 g5g7 g8g7 d2h6 g7g8 a4h4,2152,ab al op ve
G67Bw,6k1/5p1p/2r3p1/pp3bP1/7P/P1N5/1PPKR3/8 w - - 0 33,c3d5 c6d6 e2e8 g8g7 e8e5 f5e6,2127,en fe
3wvKT,8/8/8/qp1QPkp1/2p5/2P2P2/6P1/6K1 b - - 0 39,a5c3 d5f7 f5e5 f7g7 e5d6 g7c3,2176,en sp
1yCxU,r4rk1/1bB1qp2/2p2n1p/p1b1p1p1/Q7/P1NB4/1PP2PPP/R4RK1 w - - 0 18,c7a5 a8a5 a4a5 f8a8 a5a8 b7a8,2108,ge op
2cuL4,r4r2/pp1nbp1Q/2p1Rk2/6N1/2Pq1B1P/8/P4PP1/6K1 b - - 1 22,f7e6 h7h6 f6f5 h6e6 f5f4 g5h3,2197,ga mt op
1KARR,r2qk3/bbp2p2/p4prp/1p2pNn1/P3N3/1BPP1PP1/1P2Q1KP/R4R2 b q - 2 20,d8d7 e4f6 g6f6 e2e5 e8d8 e5f6,2158,ab al ga
5ZxA4,3r1rk1/1pp2p1p/p1n3p1/4B3/1PB1Q3/P3P3/3q4/1K5R b - - 1 21,d8e8 e4g6 h7g6 h1h8,2169,fe mt op
AI2mu,r1b5/8/3k1p1p/1p2p3/1Kp1P1P1/P6P/R7/3B4 w - - 2 40,b4b5 a8b8 b5c4 c8e6 c4d3 e6a2,2138,en sp
6A1Te,2bRr2k/p2R1Bpp/2p2pq1/8/8/2B3P1/PP2PK1P/8 b - - 4 25,g6f5 f2e1 f5d7 d8e8 d7e8 f7e8,2112,ve
8kozM,3rk1nr/1pp4p/p1p2pp1/6B1/4P3/5Q2/Pb3PPP/RN4K1 w k - 0 14,f3b3 f6g5 g1f1 b2a1,2186,ge
60bmK,7r/2p2pp1/3p3k/3NnR2/1PP1Q3/P5PK/3q4/8 b - - 0 37,h6g6 f5h5 g6h5 e4h4 h5g6 d5e7,2161,ab al en mt op
9SqM3,6rr/8/p7/8/1R2k3/2n4P/P4RP1/7K b - - 1 43,e4e3 f2f3 e3d2 b4d4 d2c2 d4c4,2156,en fe
I9YKL,2r2r1k/pp4pb/5pnp/8/3PP3/PQ1BPNqP/1P4P1/3R1RK1 w - - 4 27,d1c1 c8c1 f1c1 g6h4 f3h4 g3e3,2188,op sp
14XYc,8/8/8/8/6k1/4p2r/R5KP/8 b - - 1 77,h3f3 h2h3 f3h3 a2a4 g4f5 g2h3 e3e2 a4a1,2101,al en ve
2z50D,2r3k1/1b3pbp/p3p1p1/1p1pP3/qB1n4/P3Q1NP/BP3PP1/2R3K1 b - - 2 24,a6a5 c1c8 b7c8 b2b3 d4b3 a2b3 a5b4 b3a4,2125,ge
5Oogv,8/8/p7/1pPp1p2/3P1k2/R1R2P2/PKP5/6rr w - - 9 39,a3b3 a6a5 b2a3 b5b4 a3a4 b4c3,2164,en ga
5JWTI,2rr2k1/pq1n1pbp/1p2p1p1/8/2PN4/1P4P1/PB2QPKP/2RR4 w - - 1 20,e2f3 b7f3 g2f3 e6e5 d4b5 e5e4 f3g2 g7b2,2196,ab
GcXFu,r1q1r1k1/pppb1pp1/2nb3p/3p2NQ/3P3P/1Pn3P1/PBP2PB1/2KR3R b - - 3 15,c3d1 h5f7 g8h8 f7g6 d7f5 g5f7 h8g8 f7h6,2113,fe
G7p3Q,1r2k3/7R/2KP4/8/4r3/8/8/8 b - - 7 66,e4f4 d6d7 e8f8 h7h8 f8e7 h8b8 f4d4 b8e8,2112,en sp
7N1am,8/6p1/6P1/8/8/kpp5/8/1K1B4 w - - 1 49,d1e2 c3c2 b1c1 b3b2 c1c2 a3a2,2100,en ve
0mAlX,5r2/2kn2q1/4Qp1r/1pp1p2p/p3P2P/P2P1R2/BPP3P1/5RK1 w - - 5 30,a2d5 f6f5 f3g3 g7h7 f1f5 h6e6,2142,ge
6QC5r,rn1r2k1/5ppp/b1p5/p3p3/Pp2N3/1P3P2/1P1B1qPP/R2QR2K b - - 2 18,f2h4 d2g5 d8d1 e1d1 h4g5 e4g5,2131,ga op
MOI6P,4rb2/pp3ppk/5p1p/q2p1P2/3P1P2/1BP4P/PP2r1Q1/1K1R2R1 w - - 3 22,g2d5 e2b2 b1a1 a5c3 d5c4 b2b3 c4c3 b3c3,2164,ab
2DGLt,rq3r1k/1p2Q3/p1p2pp1/8/4N3/2PP3b/PP3PpP/2K1R1R1 w - - 8 22,e4f6 b8f4 e1e3 f8f6,2127,fe
MFEvw,5r2/pk6/1pp5/2q1B3/4QPn1/1P4P1/P6P/3R2K1 w - - 1 31,e4d4 f8d8 d4c5 d8d1 g1g2 b6c5,2169,en fe op sp
H25VB,8/8/8/2Pk4/5P2/3bK3/4N3/8 b - - 2 57,d3e2 e3e2 d5c5 e2f3 c5d6 f3g4 d6e6 g4g5 e6f7 g5f5,2192,en ve
9J6Ya,r1br2k1/pp4bp/2n3p1/q1p1p2n/2P1P2Q/2N2N2/PP1BBPPP/R3K2R w KQ - 0 14,e1g1 d8d2 f3d2 g7f6 h4g3 h5g3,2120,ge op
CUpQl,r1b2rk1/pp1p1ppp/n3pn2/q1p5/1bPP4/P1N1P3/1P1BNPPP/R2QKB1R w KQ - 3 8,a3b4 a6b4 e2g3 a5a1 d1a1 b4c2 e1d1 c2a1,2104,al ga op
MEa8L,7k/p5p1/1p2P1N1/8/2BP3p/8/PKP1r3/4r3 b - - 1 39,h8g8 e6e7 g8h7 c4e2 e1e2 g6e5 h4h3 e7e8q,2187,ab en
KmlrG,1r6/3k2pp/1pnb1p2/8/1pP1B3/7P/1PK2BP1/3R4 b - - 6 31,d7c7 e4c6 c7c6 d1d6 c6d6 f2g3 d6c5 g3b8,2109,al en op sp
HZ0WO,8/8/p1P5/3p4/P1nP4/7k/5Kp1/6B1 b - - 0 52,c4b6 a4a5 b6a8 f2f3 a8c7 f3f4,2162,en ve
1RdHs,r1bqkb1r/pp5p/2n1p3/2p2pp1/2NPpQ2/2P1P1B1/PP3PPP/R3KB1R w KQkq - 0 14,c4d6 e8d7 f4e5 c6e5,2120,ge ve
9UXDA,2kr1r2/B1p2p2/1p1p3Q/3q4/8/1P1b4/P4PPP/2KRR3 w - - 0 21,a7b6 d5c6 c1b2 c6c2 b2a3 c8b7,2107,ga
GEqdC,8/5p1k/6p1/1Nn4p/1P2P2q/5P2/PB4Pb/R2R3K w - - 3 26,b4c5 h2f4 h1g1 f4e3 g1f1 h4f2,2186,ab en mt
0QZEZ,8/1R4pk/p3pr2/1p1p1pq1/3P2Pr/2P2Q1P/PP3R2/5K2 b - - 7 37,f5g4 f3f6 g5f6 f2f6 g4h3 f1g1,2113,en fe ve
19KaX,3r4/4k2P/4p1p1/2R2p1B/2P1bP1K/r7/3p4/3R4 w - - 1 44,d1d2 d8d2 c5c7 e7d6 h7h8q d2h2 h4g5 h2h5,2100,en sp
BHlzG,r4rk1/1bqp1pp1/pbn1p1np/1p5Q/1P2P3/P2B1N2/1B2NPPP/2R2RK1 b - - 5 16,g6f4 e2f4 c7f4 c1c6 b7c6 b2e5 c6e4 e5f4,2159,ge op
B18Yk,8/4k1p1/1p5p/3pPQ2/3P2K1/4r1N1/7r/8 w - - 6 40,f5f4 h2h4 g4h4 g7g5 h4g4 g5f4,2157,al en ga op
Elees,6k1/6p1/1pq2bQ1/8/3PR3/2P3PP/PP3r2/7K w - - 7 41,h1g1 f2e2 e4e2 f6d4 c3d4 c6g6,2122,ab al en op
4MLi2,4r1k1/pp2qp2/1nb1N1pQ/8/8/1B4P1/PP3P1P/4R1K1 b - - 0 27,f7e6 e1e6 e7e6 h6g6 g8f8 b3e6,2198,al fe op
204d7,2k4r/R3R3/p4p2/P6p/6bP/6P1/1P1r1PK1/8 b - - 2 33,d2d7 e7d7 g4d7 a7a8 c8c7 a8h8,2129,en sp
28y1e,6k1/pp4r1/8/3pQ3/4p3/q3K3/8/6RR w - - 0 39,e3d4 a3d3 d4c5 d3c4 c5d6 c4c6,2199,en mt
23blH,3r2k1/Qp2q1p1/5p1p/1PpPpP2/4P3/3B4/3n2PP/2R3K1 b - - 3 32,d8c8 a7a2 c5c4 a2d2,2136,en ge
E7SlQ,2q3k1/5pp1/3bp3/p2p3p/Pp1Pn3/3NP2P/NP3PP1/3Q2K1 w - - 1 24,d1c1 c8c4 c1c4 d5c4,2169,en ga
3FMFS,r1bqkb1r/ppp1np2/3pP2p/3P2p1/2B2p2/2NQ1N1P/PPP3P1/R1B1K2n b Qkq - 0 12,f7f6 c4b5 c7c6 d5c6 c8e6 c6c7,2166,ab
Co959,5rk1/1pp4p/p5p1/3PpBqn/2P5/2N2K2/PP2N3/R3Q3 w - - 1 23,e2g3 h5g3 e1g3 f8f5 f3g2 g5d2,2184,fe
9dct1,8/5p2/8/6k1/8/1N1K4/6rp/7R w - - 6 61,d3e3 g2g3 e3d4 g3b3,2111,en sp
AR4nY,8/6pp/p3p3/K1kp4/8/4P1P1/1P3P1P/8 w - - 3 37,a5a6 e6e5 a6a5 d5d4 a5a4 c5c4,2118,en ve
GKX2n,6k1/7p/p2n1ppB/1p1p4/3P2P1/2P3Q1/2q2P1K/8 b - - 4 39,d6e4 g3b8 g8f7 b8f8 f7e6 f8e8 e6d6 h6f4,2109,en mt
7QNpL,8/8/8/p7/1P4p1/P4k2/6pB/1K6 w - - 2 59,b4b5 f3f2 b5b6 g4g3 h2g1 f2g1,2106,en ge
KiH7K,1k1r4/pp4pp/4p3/3n1p2/4q3/1Q2B2B/PP2KP1P/2R5 w - - 0 25,b3a3 d5f4 e2e1 f4d3,2184,ga
9rJuJ,r1b2rk1/ppp4p/3qpbp1/8/3n2n1/2PB1N1P/PP1B2P1/RN1Q1RK1 w - - 0 14,c3d4 f6d4 g1h1 f8f3 h3g4 f3d3,2184,ab
3aphb,6k1/2pq2p1/1pNr1rp1/3PR2p/p1P5/P5PP/4QP2/6K1 b - - 0 35,d7f7 e5e7 f7f8 e7e8 f6f2 e8f8,2131,en fe
Fpzj1,r7/p1pk1p2/2p4p/4b2p/3pP2q/3P1P2/PP1Q1PK1/R5R1 w - - 4 24,d2h6 a8g8 g2f1 g8g1 f1g1 h4h2 g1f1 h2h1 f1e2 h1a1,2120,al en sp
MH3UG,r3r1k1/1b5p/5ppB/2Qp4/8/5N1P/q1P2PP1/6K1 b - - 0 30,a8d8 c5c7 a2a1 g1h2 f6f5 c2c3 a1c3 c7c3,2112,ve
0TwED,R7/5p2/P1p3k1/6pp/2P5/1P3N1P/5nPK/r7 w - - 0 28,a6a7 a1h1 h2g3 f2e4,2123,en mt
9Zs9Q,3r4/1kpb3p/p2b4/Q2pq3/6p1/1P1P4/P1PN1PPP/R4RK1 w - - 2 21,f2f4 e5d4 g1h1 d6b4 a5b4 d4b4,2117,ge
Ffayh,8/1p6/p2R2k1/5N2/P5P1/6K1/1Pr2r2/8 b - - 5 38,g6g5 f5h4 f2f6 d6d5 g5h6 g4g5 h6g7 g5f6,2197,en ga
4nuAy,2r2rk1/pp3ppp/2n5/q7/1bQP4/2P1B3/P4PPP/2R1K1NR w K - 1 15,c3b4 c6b4 c4c8 b4c2,2169,ab op
8xQI7,k5r1/1b6/pPq5/4Bp2/2ppR2Q/2P2P1P/2P3r1/R4B1K w - - 0 34,e4d4 g2g1 h1h2 g1h1 h2h1 c6f3 f1g2 f3g2,2148,al fe mt op
3QfvJ,r1bqk2r/1ppp1pQp/1p3n2/4p3/4P3/2NP4/PP2BPPP/n2K2NR b kq - 0 10,e8e7 c3d5 f6d5 g7e5 e7f8 e5h8 f8e7 h8e5,2186,ga op sp
5RxKh,8/8/2pk1p2/p3p1p1/P1KPP2p/5P1P/6P1/8 b - - 1 44,d6c7 d4e5 f6e5 c4c5 c7d7 c5b6 d7d6 b6a5 d6c5 a5a6,2140,en ve
Dn6sb,r4rk1/1bq2ppp/p1n1pn2/1p1pP3/1b1N2P1/1BN1BP2/PPPQ3P/2KR3R b - - 0 13,c7e5 d4c6 b7c6 e3f4 e5c3 b2c3,2102,ge
KQ0Ki,2r2rk1/pp1R1ppp/2n5/1BN1p3/4P3/P7/1P4PP/2K4R w - - 1 19,c5b7 c6b8 c1b1 b8d7 b5d7 c8c7 d7a4 c7b7,2152,ab ga
H8SWG,r3r3/1b1Q1kpB/p2b1q1p/1p1R4/1P3P2/P7/5PPP/4R1K1 b - - 3 25,e8e7 e1e7 d6e7 d5f5 a8d8 f5f6 g7f6 d7g4,2102,fe ve
6RIEP,8/1pB5/p2Rr3/2P1k1p1/1P3n1r/6K1/P1B2P2/8 b - - 12 43,e5f6 c7d8 f6e5 d8g5 e6d6 c5d6,2101,al en sp
3NJLr,r4rk1/5p2/p5nR/1p4q1/4P1P1/1P6/1PP1n2Q/1K5R b - - 4 28,g5g4 h6g6 f7g6 h2h7,2109,mt op
JQgIT,8/5Kb1/5pP1/8/5Pk1/8/8/8 b - - 3 53,g7h8 f7g8 g4f5 g8h7 f5f4 h7h8,2120,en ge
4QKa3,7k/p1p4p/4Br2/1P2bp1b/2P1p1pq/Q3P2P/P4PP1/1R3RK1 w - - 2 30,a3e7 g4h3 e6f5 e5h2 g1h2 h3g2,2169,ab op
7Mmlo,r2qr1k1/pp3ppp/2pb1n2/2p1P3/5Bb1/2NP1N2/PPP3PP/R3QRK1 b - - 0 11,d6c7 e1g3 g4f3 e5f6,2138,fe
0pmFL,2kr4/1q3p2/2p1p1p1/1p6/5Q1p/1P5P/1PP2PPK/R7 b - - 0 32,b7c7 a1a8 c8d7 a8a7 c7a7 f4f7 d7c8 f7a7,2131,en fe op sp
E6ulS,4r2k/pp4p1/2p4p/5P2/PPP3q1/8/2Q4P/5R1K w - - 4 29,f5f6 e8e2 f6g7 h8g8 c2e2 g4e2,2130,en ve
46QC1,4r2k/2q1r1p1/5pQp/1pp2P1R/3pP2R/1p1P3P/1PP3P1/6K1 b - - 1 35,b3c2 h5h6 g7h6 h4h6 e7h7 g6e8 h8g7 h6g6,2106,al en mt op
6hekB,5b1r/3n1P1p/1np1k1p1/r3p3/1p2P1N1/1P2BQ1P/qPK2P2/3R3R b - - 3 29,f8c5 d1a1 c5e3 a1a2,2160,ge
4k7Am,r3r2k/1pq5/p6p/4pNp1/3P1n2/1B2Q2P/PP4P1/4R1K1 b - - 0 29,e5d4 e3e8 a8e8 e1e8 h8h7 e8e7 c7e7 f5e7,2142,ga
H7FNA,1k1r4/1p2bpRp/pN1q1n2/P3p3/2B1P3/1Q3P1P/1PP2P2/2K5 w - - 3 27,b6d5 f6d5 c4d5 d6h6 f3f4 d8d5,2192,ab fe ga
9U5fx,r3kb1r/ppp1np1p/3p1p2/3Pp3/4P3/2N2N1P/PPP1KPq1/R2Q3R b kq - 1 11,f8h6 h1g1 g2h3 g1h1 h3d7 h1h6,2100,sp
8wV3Q,2r2rk1/pp3pp1/1b2P2p/3p2q1/3N1RP1/2P4P/PP2Q3/2R4K w - - 1 22,f4f1 b6d4 e6f7 g8h8,2113,ve
DOixV,1k1r2r1/ppq1bp2/P1p5/8/3P4/1QP1Bp2/1P5P/R4RK1 w - - 0 31,g1h1 c7h2 h1h2 g8g2 h2h3 d8h8 e3h6 h8h6,2176,al mt op
48zjJ,r4rk1/1pp2pp1/pb1p2n1/5N1p/1P1P3q/P2QB3/2B2PP1/3R2K1 b - - 1 25,h4g4 f2f3 g4f5 d3f5,2170,ge
7SJCv,r4rk1/1p2ppbp/p1p1b1p1/4q3/2n2B2/2NB2P1/PPQ1PP1P/R2R2K1 b - - 7 18,e5f6 d3c4 e6c4 c3e4 f6b2 c2c4,2115,ab
5Sn92,1r2k3/p2p1p2/1p2pP2/2p5/2P3R1/P3P2P/8/7K b - - 0 30,e8f8 h3h4 d7d5 h4h5 f8e8 g4g8 e8d7 g8b8,2119,en sp
AjWRM,8/8/p4kpp/1p1P1p2/1P3P1P/4K3/P7/8 b - - 0 39,g6g5 f4g5 h6g5 h4h5,2192,en ve
BOJ60,Q2Rr1k1/5p2/1pRp4/1P1Pq3/7P/8/5bB1/6K1 w - - 0 42,g1f2 e5e3 f2f1 e3e1,2158,en mt
36k5g,r1bq1rk1/pppnppbp/5np1/3pN3/3P4/5NP1/PPP1PPBP/R1BQK2R b KQ - 7 7,f8e8 e5f7 g8f7 f3g5 f7g8 g5e6 c7c6 e6d8,2115,al ge op
1xSD8,1r6/5kp1/5p2/2Bp4/3P1n2/2p2P1P/P1R2P2/6K1 w - - 2 34,c5d6 b8b2 c2c3 f4e2 g1g2 e2c3,2153,en ga
0kBji,6k1/5pp1/8/1p1pr2p/1P1PN3/8/5qPP/1BR4K b - - 1 34,f2b2 c1c8 e5e8 c8e8 g8h7 e4g5 h7h6 g5f7,2172,ab en mt
EsGFI,3r1rk1/1p3ppp/3b1q2/8/6b1/2P2N2/PP2RPPP/R1B1Q1K1 w - - 5 21,c1g5 f6g6 g5d8 g4f3,2120,fe op
II2je,r1b2k2/ppp3r1/3q1p2/7Q/7P/8/PPP2RP1/4R1K1 b - - 0 26,c8h3 h5h8 f8f7 h8a8 d6c6 e1e2,2183,sp ve
91OeD,5rk1/2pR1p2/p3p1pp/4r3/5q2/2P2Q1P/PP1R2P1/5K2 b - - 1 31,f4h2 g2g4 h2d2 d7d2,2199,en ge
HtF9A,4r1k1/pb2qpp1/1p1b3p/2pp4/6QN/2P1r1P1/PP5P/1B1R1RK1 b - - 8 27,d5d4 h4f5 e7g5 g4g5 h6g5 f5d6,2108,ga
LXUKO,1r6/3R2kp/6p1/pp4N1/6P1/7P/2b2PK1/8 b - - 2 32,g7f6 f2f4 c2b3 g5e4 f6e6 e4c5,2201,en
MrsWA,q3rbk1/5ppp/8/3NN2b/4Q3/6P1/5P1P/4R1K1 w - - 1 26,e4c4 e8e5 e1e5 a8a1 g1g2 a1e5,2231,al ga op
95qpW,6k1/p4p1p/6p1/2q1p3/8/2P2Q1P/P2r1PP1/1R4K1 b - - 2 22,d2a2 f3f6 c5f8 b1d1 a2b2 d1d8 b2b8 d8f8,2209,en fe
Acn9y,r3rnk1/1pqb2pp/p1p5/2Pp2N1/1P4P1/P2BP2P/5Q2/R4RK1 b - - 4 25,e8e7 f2f8 a8f8 d3h7 g8h8 f1f8,2202,al mt op
4FbIR,8/5p2/6p1/5k1p/8/4K3/5PPP/8 w - - 0 38,h2h4 f5g4 e3e4 g4h4 e4e5 h4g5,2201,en ve
Kooy3,2k1r2r/1pp5/p1n1q3/6b1/3P2p1/P2B2B1/1PQ1NPP1/R4RK1 w - - 2 24,f1e1 e6h6 g1f1 e8e2 f1e2 c6d4 e2d1 d4c2,2254,ab al ga
9ty0B,r4r2/3kp3/2p3Q1/p3P3/4B3/8/PPP1bqP1/R2K3R w - - 2 23,d1c1 f2f4 c1b1 f4f1 h1f1 f8f1,2255,gr mt op
L6fhk,r6Q/4kp1p/2p1b1pP/1n4P1/1K6/8/1R2RP2/3q1B2 w - - 9 35,h8a8 d1d6 b4a5 d6a3 a5b6 a3a8,2238,sp
EM0sr,r2q1rk1/pb2bppp/2p2n2/3pP3/5R2/2NBB3/PPP3PP/R4QK1 b - - 0 13,f6h5 f4f5 g7g6 f5h5,2246,ge
Lz8nt,4R3/p1p3pk/3b1r2/5p2/3P3q/2P2P1P/PP4Q1/4R1K1 w - - 6 29,g2f2 f6g6 g1f1 h4h3 f1e2 g6g2,2298,en fe
5wFWh,8/8/6R1/3k4/K1n5/4p3/8/8 w - - 0 48,a4b3 e3e2 g6g1 c4d2 b3c2 d2f1,2258,en ve
Hzj7h,2rq1rk1/pb1nbppp/1p2p3/1Bn5/1P1N4/8/PBP1QPPP/R2R2K1 b - - 0 15,c5e4 d4e6 f7e6 d1d7 f8f2 d7d8 e7d8 e2g4,2296,ab ga
LeB7o,1k2r3/pp6/2pNNQ2/3p4/3P4/2P1b3/PP4q1/1K5R w - - 2 26,d6e8 g2e4 b1a1 e4h1 f6f1 h1f1,2289,en ga gr mt
9k5pC,r1b2rk1/pppp1B1p/7p/7Q/4P3/3P4/PqP1K1PP/5R2 b - - 0 16,g8h8 f7b3 f8f1 h5e8 h8g7 e8g8 g7f6 g8h8 f6g6 h8b2,2252,op sp
Kf5cL,r3k1r1/ppp2pP1/2nbb2B/8/2q5/5N2/PPP2PPP/RN1QR1K1 w q - 0 13,f3g5 c4h4 g2g3 h4h6 g5e6 f7e6,2261,ge
L3g4e,r2r2k1/p4pp1/3B4/2pN3p/1p1nP1b1/3P2P1/PP5R/2K4R w - - 1 26,d6c5 d8d5 e4d5 a8c8 c1b1 c8c5,2204,fe op
1KSLC,8/5p1p/p5p1/P2k4/3Pp3/4KP1P/6P1/8 b - - 0 38,f7f5 f3e4 f5e4 h3h4 h7h6 g2g4,2250,en ve
G15GF,r2q1rk1/ppp2ppp/1nn2b2/3P4/2P3b1/2N2N2/PB2BPPP/R2Q1RK1 b - - 0 13,c6e5 f3e5 f6e5 e2g4 b6c4 d1e2,2275,ab
5H0cH,6k1/2qp1ppp/3nr3/1ppQ4/p4B2/P2P4/1PP2KPP/4R3 b - - 5 22,e6f6 d5a8 c7c8 a8c8 d6c8 e1e8,2208,en gr mt
IVDEZ,3q2k1/3r1pp1/ppR4p/2p1P3/4QP2/1P6/P1P3PP/6K1 w - - 3 31,c2c4 d7d1 g1f2 d8h4 f2e2 d1e1 e2d3 e1e4,2217,en sp
3wKhE,r1b1r1k1/pp1n2bp/4p1p1/2p5/2B3n1/q4N2/P2B1PPP/1R1QRNK1 b - - 1 19,d7e5 f3e5 g4e5 e1e3 e5c4 e3a3,2266,ge
19Yn5,r1b5/ppp1k1Qp/3pr3/2P4q/8/2N3P1/PP4KP/4R3 b - - 3 24,h5f7 c3d5 e7e8 d5c7 f7c7 e1e6 c8e6 g7c7,2288,al ga
BvwDm,6k1/5p1p/2p3p1/1p1nqb2/3RP3/1P4P1/2Q2PBP/rN4K1 w - - 2 26,c2b2 e5d4 b2d4 a1b1 g2f1 f5h3,2254,fe
CZ2nR,5k2/2R5/1r5P/2p5/pp2P3/P7/1P6/2K5 b - - 2 46,b4a3 h6h7 a3b2 c1b1 b6h6 b1b2,2289,en ve
4o3uE,5rk1/pp6/3p2p1/2pPb2p/2P5/1P1Q2NP/P5RK/2q5 b - - 3 30,h5h4 d3g6 g8h8 g6h5 h8g7 h5e5 d6e5 g3e2 g7h6 e2c1,2205,ab en op
Bc9kz,r5k1/pp4pp/3Q2p1/3N4/3nP1P1/8/PqP4P/5R1K b - - 0 26,b2b5 d6f8 a8f8 d5e7 g8h8 f1f8,2290,al en gr mt op
6T5Rc,2kr4/pp6/2ppBppp/8/5q2/2N1r2P/PPPQ4/1K1R4 b - - 1 25,c8c7 c3d5 c6d5 d2a5 c7c6 a5d8 e3e6 d8c8 c6b6 c8e6,2200,al ga op sp
4RfRK,r1br2k1/1pq1bpp1/p3pnnp/6B1/3pP3/P2B1Q1P/1PP1NPPN/R3R1K1 w - - 0 17,g5d2 g6e5 f3g3 f6h5 g3e5 c7e5,2230,ge
BJoSV,r1b1r1k1/pp3pbp/3q2p1/2p5/3n1P2/1BNP4/PPP2QPP/R1B2RK1 w - - 4 15,c1e3 d4b3 a2b3 e8e3 f2e3 g7d4,2241,fe op
5XCZr,8/8/P1P4R/8/1B1kb2p/1r6/8/2K5 w - - 1 55,a6a7 d4e3 b4c5 e3e2 c6c7 b3b1,2263,en mt ve
2obY3,2q1brk1/p4ppp/4p3/1p2N1b1/1P1P4/P2BPQ1P/6P1/5R1K b - - 4 21,g5f6 f3e4 g7g6 f1f6,2251,ab
HPczy,1k1r3r/p4BR1/2p4p/4p3/4Pn1n/2N1Qq2/PPP5/2KR4 w - - 0 25,e3c5 f3d1 c3d1 f4e2 c1b1 d8d1,2255,al gr mt op
HLI5e,8/7k/5Kp1/5p2/P2q1P2/1Q5P/8/8 w - - 4 53,f6f7 d4d7 f7f6 d7g7 f6e6 g7g8 e6d6 g8b3,2263,en sp
5xN9r,rn1q1rk1/1p1b1ppp/2p1pn2/p1bp4/8/P2P1NP1/1PPNPPBP/R1BQR1K1 w - - 0 9,b2b3 c5f2 g1f2 f6g4 f2g1 g4e3 c1b2 e3d1,2212,al ge op
3JgXo,2r3k1/5pp1/p1qp3p/1p2b3/1P3N2/P2P1RNP/5QK1/8 w - - 4 35,g3e4 f7f5 f2a2 g8h7 e4f2 e5f4,2255,fe ve
45aXA,r4r1k/pQp3pp/8/8/3qN1n1/6P1/PP1P1P1P/R1B2RK1 w - - 1 24,e4g5 f8f2 b7a8 f2f8 g1h1 f8a8,2299,ab op
AFBX1,3r1k2/p5bQ/3N4/1pp1P1Np/5nq1/8/PPP3P1/2K2R2 w - - 5 30,d6f5 g4d1 f1d1 f4e2 c1b1 d8d1,2215,al gr mt op
H3yHe,4k3/3n1p2/2q1p1p1/1R1pP3/5P2/6PQ/1Pr4P/R6K b - - 0 30,c6b5 a1a8 d7b8 a8b8 b5b8 h3h8 e8e7 h8b8,2237,en op sp
96kgu,1r5r/p4pk1/1p4p1/3p1p1q/3P4/2P2PQ1/PP3KP1/1R2R3 b - - 5 27,g6g5 g3e5 f7f6 e5c7 g7g6 e1h1 h5h1 b1h1,2272,en ge
CaWk1,7k/3r2p1/2p3q1/p7/7p/1P2Q3/P4PPP/3R2K1 w - - 0 29,e3e2 h4h3 g2g3 g6e4 e2h5 h8g8 h5h3 d7d1,2237,en fe
7PfH5,6k1/6p1/6Kp/8/6PP/8/8/8 b - - 0 46,g8f8 g6h7 g7g5 h4h5,2250,en ve
Klp1p,8/R5pk/4p2p/P3qp2/5nP1/2Q4P/1P3PK1/8 w - - 2 38,g2f1 e5b5 f1g1 f4e2 g1g2 e2c3,2236,en ga
20dCm,2rq1r1k/p3b3/1p2pn2/7Q/2PP3P/5P2/PB2NP2/1K4R1 b - - 0 22,f6h7 d4d5 e6e5 b2e5 e7f6 e2f4,2298,ab ve
IOQPb,5rk1/5ppp/4p3/p2NNn2/1p3R2/4Q2P/PP3PPK/2r5 b - - 0 29,f5e3 d5e7 g8h8 e5g6 f7g6 f4f8,2269,en gr mt
FP1lG,2k5/1np2pp1/4p2p/1p6/1P3qP1/5N1P/2P2K2/Q7 b - - 1 26,f4b4 a1a8 c8d7 f3e5 d7d6 a8f8 d6e5 f8b4,2233,en sp
5maxf,r2q1bkn/pbp2pp1/1p5p/3Pr2P/8/2N2B2/PPPQN3/2K3RR w - - 0 20,d2h6 g7g5 h5g6 f8h6,2229,ab ge
KXbN3,r2qkbnr/pp1b2pp/5p2/2p2n2/3p4/1QN1B3/PPP2PPP/2KR1BNR b kq - 3 11,d4e3 d1d7 d8d7 f1b5 e8c8 b5d7,2274,al fe op
KMg9e,r3k1nr/pp1bppbp/1qnp2p1/2p5/2PPP3/2N1BN2/PP3PPP/1R1QKB1R w Kkq - 4 8,d1d2 c5d4 f3d4 g7d4 e3d4 b6d4,2212,ga
MiE0B,5rk1/pp4b1/n1pp3p/6pn/2PPB3/PQN1NrPb/1P3q1P/2BRR2K w - - 4 24,b3c2 h3g2 e3g2 f2f1 e1f1 f3f1 d1f1 f8f1,2222,gr mt op
F7Vdo,2Q5/RbkrN3/8/3p4/3q4/1p1n3P/6P1/7K b - - 1 46,c7d6 e7f5 d6e5 c8h8 e5f5 h8d4,2242,al ga sp
4fLee,4n1k1/2q3bp/p1n1p1p1/1pp5/8/P2P1N1P/1PPQ1PP1/4R1K1 b - - 1 22,g7b2 c2c3 b2a3 d2a2 c6d8 a2a3,2236,ge
26jtK,3b4/p1Br2k1/1p1P3q/3Qp2r/2P2p2/1PK2Pp1/P3R1P1/3R4 w - - 5 37,e2e5 h5e5 d5e5 d8f6,2246,fe
E9qs9,2r1k1r1/pQ3p2/2p1bq2/7p/1P6/P1P4P/2P2PP1/2KR1B1R w - - 1 19,f1c4 f6f4 d1d2 f4c4 h1e1 e8f8,2299,ga ve
LNPg7,5r1k/5Npp/p3n3/1p2P3/6RP/P1r2Q2/3qp1P1/5RK1 b - - 0 30,h8g8 g4g7 e6g7 f7h6 d2h6 f3f8,2235,ab mt op
HUXpx,2r3k1/1p3ppp/p5n1/5N2/1B1p1bQ1/P6P/1Pq3P1/4R2K b - - 2 25,c2b2 f5e7 g6e7 g4c8 e7c8 e1e8,2273,ab ga gr mt op
6Yd6F,r5k1/5bpp/2p4q/2QpP3/1P6/r2B3P/2P3P1/2K1RR2 w - - 2 28,c5e3 h6e3 e1e3 a3d3 c2d3 a8a1 c1c2 a1f1,2292,op sp
92o1p,4r1k1/pp2r3/2p3p1/3P1pNp/2P3n1/PP3QPq/4R1R1/6K1 b - - 1 32,e7e2 g2e2 e8e2 g5h3 e2e3 f3f4,2247,ge
9cc5n,r5r1/pp2Q1p1/2p1N1kp/q3P3/4P3/1pN4P/P1P3P1/2K2R2 b - - 0 21,a5c3 f1f6 g6h7 f6h6 h7h6 e7g5 h6h7 g5h5,2249,al en fe mt op
Emarp,8/6p1/2p4p/2k2P2/6PP/8/8/6K1 b - - 0 45,c5d4 g4g5 h6g5 f5f6 g7f6 h4h5,2248,en op ve
GOzq5,r2q3k/1bNp1Rpp/p3n3/1p2p3/6Q1/P7/1PP3PP/5RK1 b - - 3 24,d8c7 g4g7 e6g7 f7f8 a8f8 f1f8,2220,gr mt op
FgkCK,1r1k3r/3q1pb1/p6p/6p1/2pPR3/2P2Q2/PP3PPP/4R1K1 b - - 3 27,b8b2 e4e7 d7e7 f3a8 d8d7 a8a7 d7c8 a7e7,2261,al op sp
DIZPg,r3k1nr/1b1p1ppp/p1B1p3/1p6/8/2q1BN2/P1P2PPP/R2Q1RK1 b kq - 0 14,b7c6 e3d4 c6f3 g2f3 c3c6 d4g7 g8e7 g7h8,2297,ge
4TibR,8/1p1r3k/p4ppB/2b1p2p/P1Pn1P2/4Q2P/1P4P1/3R2K1 w - - 1 28,f4e5 d4f3 g1f2 c5e3 h6e3 d7d1,2203,ab en fe
48JD0,2r3k1/R4ppp/3b1nn1/8/N4P2/3q1B1P/P2B2P1/3Q3K w - - 1 23,d1e2 d3e2 f3e2 c8c2 a7a8 g6f8,2271,ve
GXwjB,6r1/3q1k2/p3r3/1p1pP3/5B1p/P1PQ1P2/7K/4R3 b - - 0 40,e6g6 e5e6 g6e6 d3f5 f7e7 f5h7 e7f6 h7d7,2249,al en ga sp
MRmEE,2kr3r/1pp2pp1/p1n2n1p/4pP2/Pq1pP3/N2P2PP/1PP1QKB1/R6R b - - 1 15,b4b2 h1b1 b2c3 a3c4 c6a5 a1a3 a5c4 a3c3,2205,ge
G11Gi,b2r4/p1krqn2/P1pNp3/4P2p/3RpPpb/1P2P3/1B2Q2P/2KR4 b - - 6 29,f7d6 e5d6 d7d6 d4d6 d8d6 b2e5,2209,fe ga
6fcjE,2b5/2p5/1p1p4/3Pk3/1PP2p1P/5K2/2B5/8 b - - 1 39,c8f5 c2f5 e5f5 b4b5 f5e5 h4h5,2280,en ve
MWHNK,2kr1b1r/pppbpppp/3q1n2/4n3/4P3/2P1QN1P/PP3PP1/RNB1KB1R w KQ - 7 10,f3e5 d6d1 e1d1 d7g4 d1e1 d8d1,2259,ab al mt op
75rZu,1r4k1/5pbp/4p1p1/2B5/3P4/P3P1Pq/1rQ2P2/R1R3K1 w - - 2 38,c2e4 b2f2 g1f2 b8b2 c1c2 b2c2 e4c2 h3h2 f2f3 h2c2,2294,al op sp
Im6Uf,3r2k1/3rq1pp/1bp5/pbppPp2/5P2/2P1B1P1/PPNR1QKP/3R4 w - - 7 26,b2b4 a5b4 c3b4 d5d4 b4c5 d4e3,2224,ge
BLrP5,r3r3/1b1n1pkp/pp1q1np1/2pP4/7B/P2Q1N2/1PB2PPP/3RR1K1 b - - 1 20,d6d5 d3c3 e8e1 f3e1 d5c6 d1d7,2280,fe
5vqUO,6k1/1b2bp2/1q4pp/1p6/2pBB3/4PP1P/6P1/Q5K1 b - - 3 30,b6c7 a1a7 c4c3 a7b7 c7b7 e4b7 c3c2 d4b2 e7f6 b2c1,2208,en ve
2IZKR,5r2/3k4/3P2p1/2pRP2p/ppP2Pp1/6P1/P7/2K5 b - - 3 36,g6g5 f4f5 f8f5 e5e6 d7e6 d5f5,2257,ab en
594tU,r4rk1/7p/p5p1/1p3Pp1/2pPR1Pq/2P4P/PPQ3K1/3R4 w - - 0 26,f5g6 f8f3 g6h7 g8h8 g2f3 h4h3 f3f2 h3h2 f2e1 h2c2,2221,en op sp ve
4H0uY,1r3rk1/p4ppp/2R5/4p3/4Q1P1/7q/PPP2P2/1K5R b - - 1 21,b8b4 c2c4 h3h1 e4h1,2267,en ge
8pK9H,r1b1k2r/pp3ppp/2p1p3/8/1bB5/2B5/PqP1QPPP/RN2K2R w KQkq - 2 12,e2f3 b2a1 e1g1 b4c3 b1c3 a1b2,2211,fe
HTor2,r2r3k/5Qpp/pq1B1bn1/3R4/1p6/7P/P1P3P1/3R3K b - - 0 28,a8a7 d6c7 d8g8 f7g8 h8g8 c7b6,2241,ga
8RCTN,r1b1r3/p5kp/1pn1pqp1/2pp4/8/2P3PP/PP2QPB1/RN2R1K1 w - - 2 19,g2d5 e6d5 e2e8 c8h3 e8e3 a8e8 e3e8 f6f3 e8d7 h3d7,2230,ab op
KvQjx,r3q1k1/1pR1nrp1/p2Bp2p/3p4/bQ1Pp3/4P3/1P2BPPP/5RK1 b - - 3 24,e7f5 e2h5 f5d6 b4d6 f7d7 h5e8 d7d6 e8a4,2256,sp
BPOz8,r4rk1/pb1p1pp1/1pp1p2p/3PPq2/n1P5/P1PBQN2/2R2PPP/4K2R b K - 2 17,f5g4 h2h3 g4g2 h1h2 g2f3 e3f3,2242,ge
9Q8Qo,3r4/p4kp1/7p/2b2p2/2p2B2/2P4P/P1P2PP1/4R1K1 w - - 0 26,e1e5 d8d1 g1h2 c5d6 e5f5 f7e6 g2g4 g7g6 f4d6 g6f5,2272,en fe
7061p,6Q1/1k6/6p1/3pPpPp/q1pPbN1P/2P1P1K1/8/8 w - - 9 53,g8g6 a4d1 g6f7 b7a6 f7e6 a6a5 e6d5 e4d5,2266,en ve
0Nf9S,6k1/5p2/2b1pP1p/1pP3pP/3KP3/1R4PB/2P5/4r3 w - - 6 37,e4e5 g5g4 h3g4 e1e4 d4d3 e4g4,2294,en ga
71Qgn,4QN2/6rk/8/p2p2B1/5P1p/6q1/PP2b3/7K b - - 3 43,h7g8 f8d7 g8h7 d7f6,2255,ab en mt
BM5jX,3k1r2/pQp3pp/1pn3r1/3Npp2/6n1/3P2q1/P1P3P1/1R2RKB1 b - - 1 25,e5e4 b7a8 d8d7 a8f8 g4h2 f1e2,2244,sp
LUGwl,r5k1/1pp2ppp/3p4/p2P1q1r/P1P3Rb/1P2BP1P/3Q1P1K/2R5 b - - 8 25,f5f3 g4f4 f3f4 e3f4,2266,ge
1F8Hg,r1b1Rr1k/ppp3pp/2np1q1n/6N1/2Bp4/8/PPP1QPPP/RN4K1 b - - 1 15,c6e5 g5f7 f6f7 c4f7,2214,fe
H9ydv,8/1pp1k1N1/p2p2b1/3Pp1NP/P3P1P1/4r3/6K1/8 b - - 0 40,g6e4 g2f2 e7f6 f2e3 e4d5 h5h6,2222,en ve
KI4V0,r3k2r/5ppp/4p3/q2pP3/b2n4/3B4/2N2PPP/RQ3K1R b kq - 3 18,d4c2 a1a4 a5a4 d3b5 a4b5 b1b5,2240,ga op
EjB7J,3k4/7R/1p6/p7/2PpB1P1/3Pn2P/P4r1K/1RN1b3 w - - 7 40,h2g3 e3f1 g3h4 f2f5,2226,ab mt
3aO95,8/p2b1r2/1p3k2/2pK1P2/8/2P2R1B/PP6/8 w - - 1 43,d5d6 d7b5 d6d5 f7d7 d5e4 b5c6 e4f4 c6f3,2237,en sp
1fXg0,4k2r/1p3ppp/5n2/5b2/P3p3/1PN2P2/3r2PP/R1K2B1R b k - 0 23,d2f2 c3d1 f2f1 h1f1,2243,ge
6wglF,3r4/pp3pk1/6p1/2P3P1/5RR1/2P5/qP3Q2/2K1r3 w - - 1 33,c1c2 e1c1 c2c1 a2a1 c1c2 a1d1,2293,al en mt op
8z9U1,2k5/1b2qr1p/pp2p1r1/3p1p2/3N2P1/1P2QP2/P1P1P1KP/3R1R2 w - - 0 25,h2h3 e6e5 d4f5 f7f5,2293,fe
5Zo3O,8/p7/1p6/5kpp/8/1P2K1PP/P7/8 b - - 1 48,h5h4 g3h4 g5h4 e3f3 b6b5 b3b4 a7a6 a2a3,2210,en ve
6MAQu,r5k1/bp3pp1/pqp2n1p/n2p1P2/7B/1B1Q4/PPP1NPPP/4R1K1 w - - 2 18,d3f3 b6b4 c2c3 b4h4,2231,ga
M9mB4,r1b2r2/pp2npp1/2n1p1k1/q2pP1N1/3P2QP/2b5/PP3PP1/R1BK3R b - - 1 13,f7f5 h4h5 g6h6 g5e6 c3d2 g4g7,2262,ab mt
7P1Hs,6nr/4kpp1/1pqNp1p1/1B1pP3/3Q4/P3PK2/6PP/n1r4R b - - 0 26,c6c5 h1c1 c5c1 d4b6 h8h3 g2h3,2240,sp
GCa2P,2R3k1/1p1qb1p1/3Np2p/3nPp1P/p2PN3/Pr4PK/3Q4/8 b - - 1 39,g8h7 e4c5 d7c8 d6c8,2224,ga ge
8C9d6,k6r/1pB2p2/p4P2/8/3P4/qnP2Q2/2K3P1/4R3 w - - 3 38,e1b1 a3a2 b1b2 b3a1 c2d3 a2b2,2298,al en
3Q032,r3rnk1/1pq1bpp1/p2p3p/4pb1B/4N3/P5B1/1P3PPP/1QR2RK1 b - - 3 20,f5e4 h5f7 g8f7 b1a2 f8e6 c1c7,2296,al fe op
DGLH3,8/8/1B6/P2p1p1k/2pPp3/2b3P1/4K3/8 b - - 1 45,c3a5 b6a5 h5g4 a5c7,2201,en ve
2Cgp3,r1bq1rk1/pp4pp/4p3/3nNp2/3b1B2/3B1Q2/PPP2PPP/R3K2R w KQ - 0 16,c2c3 d5f4 f3f4 d4e5 f4e5 d8d3,2233,ab
69tpq,2q1k3/1p1b1RR1/3p4/p3p3/2Ppp2P/3P4/PP6/6K1 b - - 1 35,e8d8 f7f8 d7e8 f8e8 d8e8 g7g8 e8d7 g8c8,2245,al en op sp
IGD6l,2r1kb1r/1p1n1ppp/p2p4/P2Pp3/4q3/1P2N3/2P2PPP/R2QKB1R b KQk - 2 16,f7f5 a1a4 e4a4 b3a4,2291,ge
A7MDd,2R5/5p2/4p1kp/3pq3/8/4PQP1/1r3n1P/6K1 b - - 1 40,f2e4 c8g8 e5g7 f3g4 e4g5 g8g7,2270,en fe
9u22D,8/1p3k1p/2p3p1/2Pq4/1P6/4QpP1/6KP/8 w - - 0 39,e3f3 f7e6 f3d5 e6d5,2248,en ve
5J6Ia,r3kbnr/ppp2ppp/4b3/4P3/2BPq3/4p1P1/PPP4P/RNBQ1RK1 w kq - 3 10,b1c3 e6c4 c3e4 e3e2 d1e2 c4e2,2229,ga op
FHcX0,r4k1r/pb4qp/1p3np1/2n5/N1B5/BP6/P1P1QPPP/R5K1 b - - 1 18,a8e8 a4c5 e8e2 c5e6 f8g8 e6g7 g8g7 c4e2,2275,ab ga op
8lZnR,5r2/pPp1k3/3p4/4p2q/4P3/P2P1Np1/2P1Q1P1/R5K1 w - - 0 28,a1b1 f8h8 g1f1 h5h1 f3g1 h8f8 f1e1 h1g1 e1d2 g1b1,2216,al en sp
9iUX8,1kr5/1p1q1p2/pQ1p1b1p/B1pP4/1PP3pN/3P2p1/P6P/4RK2 w - - 0 29,h2g3 f6d8 b6d8 c8d8 a5d8 d7d8,2225,ge
ALTyH,6k1/q4r1p/1p2Q1p1/4p3/3bP3/5P2/P5PP/2R4K b - - 1 26,a7a3 c1c7 a3f8 c7c8 f8c8 e6c8,2213,en fe
0MMzd,8/p3rk2/6p1/3p4/2PBpPq1/1Q3bPr/P4R1P/4R1K1 w - - 1 31,c4d5 h3g3 h2g3 g4g3 g1f1 g3h3 f2g2 h3g2,2258,mt op
9OGFk,2kr3r/ppp2pp1/5n2/3qn1N1/3B2p1/2P5/P3BPP1/R2Q1RK1 w - - 0 17,d4e5 d5e5 e2g4 c8b8,2267,ve
2pNCW,2r2r1k/3Rq2p/p6N/1p2bp2/8/7R/6P1/3Q3K b - - 5 39,e7e6 d7h7 h8h7 h6f5 h7g8 d1g4 g8f7 h3h7 e5g7 h7g7,2203,ab op
MAZqp,6r1/8/8/4kPK1/6PR/8/8/8 w - - 1 67,g5h5 e5f6 g4g5 f6f5 h5h6 g8h8 h6g7 h8h4,2202,en sp
Hpc0r,2r2rk1/4ppbp/2q2np1/p1p5/P1P2P2/2B1P3/2N1Q1PP/1R3RK1 b - - 3 22,c6a4 b1b5 f6e4 c3g7 g8g7 f1a1 a4a1 c2a1,2206,ge
2oyNZ,8/p1p3pk/2p5/5q2/6rp/1Q6/PB3PP1/4R1K1 w - - 2 32,b3e6 f5f3 e6g4 f3g4,2252,en fe
Gw7jT,4k2r/R5qB/1p1pQ3/1P2b3/8/6r1/6P1/6K1 b - - 0 36,e8d8 a7a8 d8c7 e6c4 c7d7 h7f5 d7e7 c4e6,2269,mt
KJCRu,8/8/4R3/8/2P5/r3K3/5p2/5k2 w - - 1 63,e3d2 f1g2 e6g6 a3g3,2219,en ve
3cN8H,4Qb1k/5p2/pp1p1Npp/2pP1qP1/P1P2P1P/8/6K1/8 b - - 6 36,h8g7 g5h6 g7f6 e8d8 f8e7 d8h8,2257,en ga mt op
CooA8,r1b1kb1r/1p5p/p1npP1p1/8/2Bq4/2N2Q2/PP3PPP/R4RK1 b kq - 1 15,d4c4 f3f7 e8d8 e6e7 f8e7 f7c4,2265,ab ga
Bi4sC,5n1r/p3k1r1/1pp1p1P1/3pP1K1/3P4/2PB2R1/PP5p/7R w - - 0 28,g3g2 f8g6 d3g6 g7g6 g5g6 h8g8 g6h5 g8g2,2210,al en op sp
FQtTQ,r1b1k2r/5ppp/p3p3/3p4/1b2n3/1PNBP3/qBQ2PPP/2R1K2R b Kkq - 1 14,e8g8 d3e4 d5e4 c1a1 a2a1 b2a1,2238,ge
26GoU,2k4r/pp4p1/2p3q1/4pp1p/1R1r1b2/P2P1PPB/2P1Q1KP/1R6 b - - 5 27,b7b6 b4d4 e5d4 e2e4 h8f8 e4f4,2217,fe
4FHeG,3r4/5k2/3P2pp/1pp1P3/4K3/p7/3R2PP/8 b - - 1 42,f7e6 d2f2 a3a2 f2a2 d8f8 a2a7,2214,en ve
Lt4Qq,5rr1/p1p4b/1p1kPn1p/1Q3n2/3P1q2/1B3P2/PP3RN1/3R2K1 b - - 0 29,f8e8 b5b4 d6c6 d4d5 c6b7 b4f4,2206,ab
3E046,7k/pQ4bp/6p1/2p5/3p1RnP/3P2P1/PPPBq1K1/8 w - - 1 27,g2h3 e2h2 h3g4 h7h5 g4f3 h2h1 f3e2 h1b7,2277,en ga op sp
HSMX3,r3kb1r/ppqn1ppp/2n1p3/1Q1pP3/2pP1B2/2P2N1P/PP3PP1/RN3RK1 w kq - 0 12,f4h2 d7b6 b2b3 a7a6 b5b6 c7b6,2258,ge
JnJGO,8/5pp1/4p2p/1pk1PPP1/4K2P/8/8/8 b - - 0 47,b5b4 f5f6 g7f6 g5h6 b4b3 e4d3 b3b2 d3c2,2256,al en
KFu2B,2b1B1k1/5pb1/3p2pp/q1p5/4n2B/2N2N2/rPQK1PPP/3R3R w - - 0 20,c2e4 a5c3 d2e2 c8a6,2244,fe
4S9rE,8/k1RN4/1p1Kp3/2p5/2Pp1P2/1q1P4/8/q7 b - - 9 53,a7a6 d7b8 a6a5 b8c6 a5a4 c7a7,2220,en mt
H4Ejy,3R4/5p2/4pB1k/3bP2P/p5P1/Pp4K1/6r1/8 w - - 3 49,g3f4 g2f2 f4e3 f2f6 e5f6 b3b2 d8b8 d5b3,2276,en op ve
3yBjQ,2r1r2k/pp3Bpp/8/q3p3/1nP1P1PP/2KP1Q2/1P6/3R3R w - - 1 20,f7e8 b4c6 c3c2 c6d4 c2b1 d4f3,2213,ab ga
9znOH,5r1k/p7/8/5p2/2QR1Pp1/2P4q/P1P5/1R3K2 w - - 7 40,f1e2 f8e8 e2d1 h3h1 d1d2 h1b1 c4e2 e8e2,2231,en sp
DB4b7,6k1/1bpq3p/pp1p1rpB/3PbrN1/2P5/1P1Q3P/P5P1/4RRK1 w - - 4 24,f1f5 g6f5 g5f3 f6h6 f3e5 d6e5,2243,ab ge
31DFp,1r3rk1/5ppp/3p4/3Bp3/QP2P2P/7R/3K1qP1/R7 w - - 0 25,d2d3 f2d4 d3e2 b8b4 a4a7 b4b2 e2f1 b2b1 a1b1 d4a7,2246,al
0Yn8j,rnbk2nr/ppp2Qpp/8/4b3/2Bqp3/8/PPP2PPP/RNB2RK1 b - - 2 8,g8h6 c1g5 e5f6 f7g7,2244,fe
8Puwj,8/4p2p/6P1/2kpp3/2p1r3/2K2RR1/8/8 w - - 1 40,g6g7 e4e2 g3g4 d5d4 g4d4 e5d4,2235,en mt
94ro5,8/7p/p5p1/1p1k2PP/2nP1K2/3B4/8/8 b - - 4 36,d5d4 d3g6 h7g6 h5g6 c4e3 g6g7 e3d5 f4f5,2237,en ve
IKhxH,4kr2/5pR1/4q3/2p2Q2/8/pP6/P4P2/2K5 w - - 0 33,f5c5 e6e1 c1c2 e1e2 c2c3 e2b2 c3b4 b2g7,2281,en sp
GrtWp,r1bqr1k1/ppp1bppp/8/4P3/1nP2P2/1P3NB1/2Q1B1PP/1R3RK1 w - - 3 21,c2e4 e7c5 g1h1 f7f5 e4d5 b4d5,2219,ge
E1LV0,rn3r2/pp2ppb1/1q1pb1k1/6Np/3P1B2/1P3N2/P1P2PP1/R2QK3 b Q - 3 14,g7f6 d1d3 e6f5 f3h4 g6g7 h4f5,2268,al
5JlcC,8/1pp4p/1r1p2b1/3Pk2P/p1P1P1p1/P2R2P1/1P1N1r2/2K4R b - - 0 33,g6e4 h1e1 f2d2 d3d2,2202,en fe
DiiQV,7k/6pp/1p2p3/3p4/2q1pP2/3b2PB/7P/Q1K4R w - - 10 32,c1d2 c4c2 d2e3 d5d4 a1d4 c2e2,2201,en mt
9G91X,r2qkb1r/1b3ppp/p1npB1n1/1p6/3NP3/2N3B1/PPP2PPP/R2Q1RK1 b kq - 0 11,f7e6 d4e6 d8d7 c3d5,2207,ve
DoHmp,4r1r1/p4Q2/1p3p1k/2p2P2/P2p1N2/4P1qP/1P2R1P1/6K1 b - - 1 38,g8f8 f7h5 h6g7 h5e8 f8e8 f4h5 g7h6 h5g3,2205,en ga op
IPsK6,7r/ppk2r1N/4p2R/3pP1p1/2pP1nP1/2P5/PP3K2/7R w - - 12 44,h7g5 h8h6 h1h6 f4h3 f2e3 h3g5,2212,ab en
6BJQY,8/1q2bk1r/1p4p1/p4pP1/P1PBbP2/1P2R1K1/5Q2/4R3 w - - 3 40,f2e2 e7g5 e3e4 g5h4 g3g2 h4e1,2281,op sp
2INFh,3qkb1r/2pb1ppp/2Q2n2/r3p3/3p4/4P3/PP1P1PPP/R1BNKBNR w KQk - 1 12,c6f3 e5e4 f3g3 f6h5 e3d4 h5g3,2280,ge
0NncB,5rk1/p4pp1/3Q3p/4p3/4q3/7P/PPr2P2/K2R2R1 b - - 3 22,e4e2 g1g7 g8g7 d1g1 g7h7 d6f8,2222,al en op
EVoGU,4kb1N/4p1p1/b1p2p1p/3n4/1p1P4/qP1B1Q2/r2B1PPP/3KR2R w - - 0 23,d1e2 a6d3 f3d3 d5f4 e2e3 f4d3,2280,al fe
CcLDI,1r2r1k1/5ppp/p7/q2P4/2B1n1bP/1PN1B3/P1PK1PQP/R6R w - - 3 23,d2c1 a5a3 c1b1 e4c3,2216,mt
5iMPh,8/pp1k4/3p1K2/8/5P2/8/P7/8 b - - 2 35,d7e8 f6g7 e8d7 f4f5,2294,en ve
CL5yb,2kr3r/ppp2pp1/2p1bq2/2B5/4P2p/3P4/P1PNB1PP/1R1Q2K1 w - - 0 16,d1f1 f6g5 c5b4 a7a5 d2f3 g5e3 f1f2 e3f2 g1f2 a5b4,2241,ga
4QxYy,7r/3k4/pp1p2pr/2pP1p2/P1P1Pp2/1P3P1b/2B4R/2N3RK w - - 0 30,e4f5 h3f1 g1f1 h6h2,2262,ab
Lo5ru,4Rrk1/p5p1/2P4p/2q5/5n2/P5Q1/7P/4R1K1 w - - 4 44,g3e3 f8e8 e3c5 e8e1 g1f2 f4d3 f2g3 d3c5,2292,en fe ga sp
6BEaJ,r5k1/5rpp/2p1pp2/2n1b2P/1pB1P1Q1/1P3P2/qBK5/1R5R b - - 3 26,c5a4 g4e6 a4b2 e6f7 g8h8 b1a1 b2c4 a1a2,2264,ge
CPkNv,r3r2k/pp3Q1p/2p3p1/3p4/3b2n1/1BN2RN1/PPP3Pq/R1B2K2 w - - 0 20,c3e2 h2g1 e2g1 g4h2,2278,mt op
9Vckw,5k2/3P4/p3K3/1p5R/8/2pr3p/P7/8 b - - 0 45,f8g7 h5h3 d3h3 d7d8q h3e3 e6f5,2251,al en ve
ClKXp,rn2rk2/1bp2p1p/p3p1p1/1p1nP3/3PN3/P2B2Pq/1P1QNP1P/2R2RK1 w - - 1 18,e4c5 h3g2 g1g2 d5f4 g2g1 f4h3,2278,ab al mt op
FJwIs,r2qr1k1/ppn2p2/3p2pb/2pPn2p/P3P3/1P2N2b/2Q1NPP1/R1B1RBK1 w - - 0 20,g2h3 e5f3 g1h1 f3e1 c2c3 h6g7 c3e1 g7a1,2248,ga sp
LZ0fS,3r1bk1/2q2ppp/2N5/3p4/2pP2Q1/2p4P/rP2RPP1/4R1K1 w - - 2 33,c6d8 c3b2 d8e6 f7e6 g4e6 c7f7 e6b6 c4c3,2279,ge
0utCN,r1bq1rk1/1pp2pp1/p2p2np/4p1b1/P2PP3/1BP1NQPP/1P3P2/R1B1R1K1 b - - 0 16,c8h3 f3h5 d8d7 h5g6 g8h8 g6h5,2241,fe
Ee281,3R4/3P4/4k3/8/6K1/8/3r1p2/8 w - - 0 62,d8e8 e6f7 d7d8q d2d8 e8d8 f2f1q,2210,en ve
BQivU,r4rk1/2p2ppp/P2p4/4p2n/4P2q/1BNP1P1b/1PP1Rb1P/R1BQ3K w - - 2 18,c1e3 h5g3 h2g3 h3g2 h1g2 h4g3 g2f1 g3g1,2229,ab al mt op
5sUNa,7r/1p2Q3/2p2p2/p1k1p1p1/P1PnPb1p/1q3P1R/8/1B1R3K b - - 1 49,c5c4 b1a2 b3a2 e7f7 c4c5 f7a2,2221,fe op sp
9QXig,4r1k1/1B3pp1/p6p/4Bn2/PPb5/2r5/5PPP/4RRK1 w - - 3 26,b7c6 e8e5 e1e5 c4f1 g1f1 c3c1 f1e2 f5d4 e2e3 d4c6,2212,al ga ge
BWGYI,8/1R5p/6pk/8/3PpK1P/1p2P3/3n1PP1/1r6 b - - 1 43,b3b2 g2g4 g6g5 f4f5 d2f3 h4g5 f3g5 b7b6 h6g7 f5g5,2298,al en ve
FjXeU,r3k1nr/3pbpp1/7p/1p2P3/3pNB2/3P3b/PP3P1P/2R1R1K1 b kq - 1 18,a8a2 e4d6 e7d6 e5d6 e8d8 e1e8 d8e8 c1c8,2267,ab al mt op
DkAEx,8/8/8/5p2/1PpBk1P1/1bK5/rp6/1R6 w - - 0 44,g4f5 a2a1 b1b2 a1c1 c3d2 c1d1 d2e2 d1d4,2258,en sp
90MHF,r2q1rk1/pppn1ppp/2bb4/3P4/2B5/8/PP1NQPPP/R1B2RK1 b - - 0 13,f8e8 e2d1 c6d5 c4d5,2213,ge
K3taH,4r3/pb3ppk/7p/2Q2Pq1/2B2R2/8/PP4PP/4rR1K w - - 1 28,c5g1 b7g2 g1g2 g5f4,2208,fe
JEUTZ,8/8/8/4kppp/8/4KPPP/8/8 b - - 0 52,f5f4 g3f4 g5f4 e3d3 e5f6 h3h4,2212,en ve
MW0ZN,r4rk1/2p2ppp/p2p2n1/1p1P4/4P1n1/1B2RNNq/PP3P2/R2Q2K1 w - - 1 20,e3c3 g6h4 f3h4 h3h2 g1f1 h2f2,2235,ga mt op
C83Sk,rnbq1r2/pp4p1/4p1kn/2bpP1N1/5B2/2N3Q1/PPP2PPP/R4RK1 b - - 4 15,f8f4 g5e6 f4g4 g3d3 h6f5 e6d8,2213,ab
0ez13,8/pp4p1/7p/2Pk2r1/1P2p1P1/P2pK2P/8/2R5 b - - 0 40,h6h5 c5c6 b7c6 c1c5 d5e6 c5g5,2221,en sp
JOlBN,r2qk2r/1p2bpp1/2p1p1p1/p1P5/3P1BR1/1P2R2P/P1Q2PP1/1K6 b kq - 6 26,d8d4 f4d6 d4d5 e3e5 h8h5 e5d5,2228,ge
1Z6Ry,3k2r1/2p5/1p4q1/3Q1prp/PP1p4/8/2P1R1P1/4R1K1 b - - 1 35,g6d6 e2e8 g8e8 d5a8 d8d7 a8e8,2254,en fe mt op
DH4QP,8/8/8/2p3p1/1p3kP1/1PPP4/3K4/8 w - - 1 69,c3b4 c5b4 d3d4 f4g4 d4d5 g4f5,2213,en ve
50sNC,r3k2r/pp1bppbp/1qn3p1/1BnQ4/3N4/2NP3P/PPP2PP1/R1B1K2R w KQkq - 3 12,d4c6 b7c6 d5f3 g7c3 b2c3 b6b5,2205,ga
7jux3,rn1q2k1/p1pp1rp1/1p2p2p/4PP1Q/3Pn3/8/P1P4P/R1B1K1R1 b Q - 0 15,f7f5 g1g7 g8g7 c1h6 g7h8 h6g5,2280,ab al op
Inv0K,4k3/1p5p/p1pnPP2/6Pp/2r1BK2/7P/P2r4/4RR2 w - - 3 37,f4e5 c4e4 e1e4 d2d5 e5f4 d5f5 f4e3 f5f1,2201,en op sp
2BG50,5rk1/pR6/2p3p1/3p2Np/3Pn2P/2P2P2/PP6/5K2 w - - 1 32,b7g7 g8g7 g5e6 g7f7 e6f8 e4f6 f8g6 f7g6,2251,en ge
4RtbB,1q1R1r1k/5bbp/6p1/1Qp1N3/4nP2/4P1PB/PB5P/5RK1 b - - 0 24,b8b5 e5f7 h8g8 f7h6 g7h6 h3e6,2277,fe mt
MIvlz,8/8/p5p1/1P6/P1p1Kpkp/8/6PP/8 b - - 0 50,h4h3 g2h3 g4h3 e4f4 c4c3 f4e3,2214,en ve
09EGC,5k2/5pp1/1p2p2p/p2qP3/1r3B2/Q7/5PPP/4R1K1 w - - 0 32,e1b1 d5e4 b1c1 e4f4,2267,en ga
Me7Sz,r3kb1r/pp1B1ppp/4p3/q2N4/3P4/4QP2/4KP1P/1R5R b kq - 0 22,e8d7 b1b7 d7d8 e3g5 f7f6 b7d7 d8d7 d5f6 g7f6 g5a5,2245,ab al op
JHS2U,8/2pk1r1p/4p3/1Q1p4/4q3/R1p3P1/K1P4P/8 b - - 1 40,c7c6 a3a7 d7d6 b5b8 d6c5 a7a5 c5d4 a5a4 d4e3 a4e4,2274,en sp
5gUXN,2r1r1k1/1pq3pp/2n1bp2/2b1p3/2Np4/PR1P2P1/3BQPBP/1R4K1 b - - 2 26,c6d8 b3b7 d8b7 b1b7 c7d8 d2a5 d8e7 b7e7,2261,ge
AYKhg,r7/1kq2p2/2p5/ppQbPP2/4p1P1/2P1B3/5K2/1R6 b - - 2 45,a5a4 c3c4 d5c4 c5c4,2233,en fe
3mt9g,4k3/4P1R1/5Bp1/8/2p3Pp/bp5P/rP4K1/8 b - - 2 50,a2b2 g2f3 e8d7 g7g8 b2f2 f3f2,2221,en ve
3rx6V,2Q5/1p3pkp/1P1p2p1/2pPp3/2P1P3/5PK1/6PP/2q2B2 w - - 1 40,c8b7 c1e1 g3h3 g6g5 g2g3 e1f1 h3g4 g7g6 b7f7 g6f7,2247,en ga
54aVq,r4r2/p6k/1pq2b1p/5Np1/8/3Q2P1/PP5P/3R1RK1 b - - 4 28,a8d8 f5d4 h7g7 d4c6 d8d3 d1d3,2201,ab
8hXa0,2b1r3/p2n2k1/1q3pp1/1P5p/1P1B1P2/3Q2P1/7P/2R3K1 b - - 2 38,b6d6 c1c8 e8c8 d4f6 d6f6 d3d7 f6f7 d7c8,2270,ab al ga sp
1IcuC,r4n2/2p1rk2/bp1p2p1/p2P1p2/2PN1P1Q/8/PPB3q1/1K1RR3 b - - 11 29,a8e8 e1g1 g2g1 d1g1,2272,ge
856FS,2k3rr/pppq1p1p/5p2/2bP4/2P5/2N2Q2/PP3PPP/R4RK1 w - - 0 14,f3f6 d7h3 f6f5 h3f5,2291,fe
G3NkC,8/1pk2R2/2p2n1p/2B5/1P6/2q5/5PPP/r3RK2 b - - 9 32,c7d8 c5b6 d8c8 f7f8 f6e8 f8e8 c8d7 e8d8,2234,en mt
2I3DN,8/8/3b1k2/8/1N2P1p1/1K4P1/6P1/8 b - - 0 51,d6b4 b3b4 f6e5 b4c5 e5e4 c5d6,2265,en ve
IpOYw,8/6k1/5p2/5p2/3P1Q2/2q5/6PK/8 b - - 0 48,g7g6 f4g3 c3g3 h2g3 g6g5 g3f3,2350,en ve
JZNLp,r4b1r/pppqkp2/2n2Npp/4pbN1/2P4Q/3P4/PP3PPP/R1B1K2R b KQ - 3 12,e7f6 g5h7 f6g7 h4h6 g7g8 h7f6,2374,ab mt
FxMji,2br2k1/pp3ppp/2p2N1q/2p1P1r1/2P4Q/2PP1R1P/P5BK/8 b - - 4 30,g8f8 h4g5 h6g5 f6h7 f8e7 h7g5,2362,al ga op
3jKk3,3r2nr/8/1pk2p2/2b1pQpp/4P3/2qP4/P4PPP/R2R2K1 b - - 1 21,d8d3 f5c8 c6d6 d1d3 c3d3 c8d8 d6e6 d8d3,2301,sp
GSdbw,5rk1/1p2prbp/p1n1R1p1/3p4/3P4/2NBP2P/PP4P1/4R1K1 w - - 1 22,e1f1 f7f1 d3f1 g8f7 e6c6 b7c6,2379,ge
GeCUd,6k1/4rppp/p1q5/6P1/3p1Q2/1b5P/1PPR4/2K4R w - - 0 27,f4d4 c6h1 d2d1 h1c6 d4c3 b3a4 d1d8 e7e8 c3c6 a4c6,2396,en fe
ELhFG,3r2k1/1b4pp/p3R3/1pq1p3/4P1Q1/3r2PB/PP5P/5R1K b - - 3 27,c5e3 e6e8 d8e8 g4e6 e8e6 h3e6 g8h8 f1f8,2334,gr mt op
MJ2m8,r2q2k1/pppn2p1/4R2p/2b5/6Q1/2N4P/PPP2rPK/R1B5 b - - 1 16,d7f6 g4c4 d8d4 e6e8 g8h7 c4d4 c5d4 e8a8,2342,ab
9WpF0,5r2/pp2k3/4pprn/6qp/2PNP3/5B2/PP4PP/4QRK1 b - - 0 30,h6g4 e1b4 e7f7 b4f8 f7f8 d4e6 f8e7 e6g5,2322,al ga op
4lWe2,8/pp2Q2p/2bpB1p1/4p1k1/2P1P3/8/P2q2PP/6K1 b - - 0 25,g5h5 e7h7 d2h6 g2g4 h5g5 h2h4 h6h4 h7e7 g5f4 e7h4,2303,al en sp
6zUfs,2rr2k1/1b3ppp/p2q1nn1/1p1P4/2BR4/2N2N1P/PPQ2PP1/4R1K1 w - - 0 21,c2b3 b5c4 b3b7 c8c7 b7c6 c7c6,2309,ge
DSfdT,r1b1k3/ppp1b2p/3q2r1/3N3Q/3np3/2N5/PPPP1PPP/R1B2RK1 w q - 5 14,h5h7 d4f3 g1h1 g6h6 d5f6 d6f6,2378,fe
4yZ7o,8/5p2/4p2p/p2pP3/1k2b2N/4P1P1/3KB3/8 w - - 0 40,e2h5 a5a4 h4f3 a4a3 d2c1 b4c3,2318,en ve
HWaSN,2r2rk1/pb4pp/1p2Q3/4N1q1/3N4/8/P4PnP/4RRK1 b - - 0 24,g8h8 e5f7 f8f7 e6c8 b7c8 e1e8 f7f8 e8f8,2304,al ga gr mt op
8KuZB,r1bqr1k1/p1p2ppp/2P5/2n5/8/P1N1nN2/5PPP/R2QKB1R w KQ - 0 16,d1d8 e3g2 e1d1 e8d8,2305,ab
CntDj,r1bk1n1r/p4Bp1/1ppq1b1p/3N4/8/4Q3/PPP2PPP/2KR3R b - - 0 18,c8d7 d5f6 d6f6 e3e8 d8c7 e8a8,2301,fe sp
M2T1I,2kr3r/pp3pp1/1npB1p2/8/8/1PQ4P/q1P2PP1/2KR1R2 b - - 0 21,b6d5 d1d5 d8d6 d5a5 a2a5 c3a5,2339,fe ge
MXdAk,8/4k3/5p1p/p1p2p2/2P1pPPP/PP2K3/8/8 b - - 0 43,e7e6 g4f5 e6f5 h4h5 f5e6 e3e4 f6f5 e4d3,2355,en ve
GPHxY,1qR1nrk1/5ppp/1b1p4/1b1P1N2/1P2PP2/6QP/6B1/7K b - - 1 29,b8a7 g3g7 e8g7 f5h6 g8h8 c8f8,2355,al gr mt op
5TWx7,6rk/p1p2p1p/7p/8/3P4/1B3Pnq/PPP5/R2QR1K1 w - - 2 23,b3f7 g3e4 f7g8 h3g3 g1f1 g3f2,2331,ab mt op
C0jPs,2r2rk1/1p1b4/6P1/p2p3p/5p1q/PP5N/4B1QK/6R1 b - - 1 33,c8c3 g2d5 d7e6 d5e6 g8g7 e6d7,2332,ga
2kjyK,2kr1r2/Qpp2p2/7p/2P2q2/1P4p1/P4PP1/4nKP1/3R1R2 b - - 3 25,d8d1 f1d1 c7c6 a7a8 c8c7 a8f8,2353,en sp
1POzs,r2qr1k1/2p2pbp/p2p2pB/2p5/2P1P1bP/2N5/PP1Q4/2K1RB1R w - - 2 17,h4h5 g7h6 d2h6 g6g5 f1h3 e8e6 h6e6 g4e6 h3e6 f7e6,2364,ge
FnLIw,8/5k2/5P2/3p2K1/3P4/1PP5/2b5/8 w - - 1 55,b3b4 c2d3 b4b5 d3b5 g5f5 b5d7 f5e5 d7e6,2345,en ve
JPXmX,1Q6/pb1k1q2/1p1Bp3/2p3P1/2P5/8/PP1pnPP1/1K1R4 w - - 8 40,d1d2 f7h7 g5g6 b7e4 b1a1 h7h1 d2d1 h1d1,2305,en gr mt
H953l,8/5pk1/p1RBr1p1/PP2p3/4n3/2P5/6KP/8 b - - 0 45,a6b5 d6f8 g7f8 c6e6 f7e6 a5a6,2302,ab en op
EUBh3,8/8/2pk4/3p4/6Q1/3P2pp/1P3r2/7K w - - 3 54,g4h3 f2h2 h3h2 g3h2 d3d4 d6e6 h1h2 e6f5,2306,en ga ve
0dYSe,4r3/R3bkq1/2b2p2/1p6/2pP4/2Pr1P1p/PP2Q1P1/4R1K1 b - - 1 34,c6d5 e2e7 e8e7 e1e7 f7g6 e7g7,2399,sp
6WanY,1k1r3r/ppp2p1p/5p2/3P4/1b1Q4/2N5/PqP2PPP/1R2R1K1 b - - 3 18,b4c3 d4a4 b2b6 b1b6,2301,ge
CCpED,5rk1/p1p2ppp/5n2/2b3q1/2P1p1b1/8/PP1PQP1P/RNB1KR1B w Q - 2 14,f2f3 e4f3 h1f3 f8e8 f3g4 g5g4 e2e8 f6e8,2302,fe
4VfQN,7k/3Q2bp/5qp1/2pB4/8/8/Pr4PP/4R1K1 w - - 1 27,e1f1 f6f2 f1f2 b2b1 f2f1 g7d4 g1h1 b1f1,2319,al en gr mt op
DYuMr,rn2kr2/ppp4p/3P2p1/7q/4Q1b1/B1P2NP1/P1PPK1P1/R7 b - - 0 17,e8f7 e4e7 f7g8 e7f8 g8f8 d6d7 f8f7 d7d8q,2317,ab op
AwN4B,5rk1/1p4pp/p3Rb2/8/1Pp5/P1q5/6PP/R2Q2K1 w - - 1 24,d1d5 c3d4 d5d4 f6d4,2383,en ga
CumiV,1rq2bk1/5Np1/6Q1/p1pn4/P7/8/1B3PPP/6K1 b - - 0 28,b8b7 f7g5 f8d6 g6h7 g8f8 h7h8 f8e7 h8c8,2329,sp
C7uuh,2rqr1k1/3b1pbp/p2p2p1/1ppPp3/4P3/PPBn1PP1/3NQ1BP/1R3RK1 b - - 1 18,b5b4 c3a1 d7b5 d2c4 d3f4 g3f4,2330,ge
InBRu,4r1k1/pp3pb1/3R3p/1N3pq1/2P5/PP1Qr1PP/5RB1/6K1 w - - 1 28,d3d5 g5g3 d5f5 e3e1 f2f1 e1f1 f5f1 e8e1,2378,fe
5XQqZ,3rk3/p4ppp/1b2pn2/4N1B1/4N3/8/PPn2PPP/R4K2 w - - 4 23,e4f6 g7f6 a1c1 d8c8,2334,ve
1WQe4,r5k1/pR3bpp/4p3/3pP3/2pP4/4q1PB/7P/5Q1K b - - 4 23,a8f8 f1f7 f8f7 b7b8 f7f8 h3e6 g8h8 b8f8,2305,al en gr mt op
9NhWq,3r1r1k/7p/2p2nb1/2P1N3/pP6/P1B4P/1K1p1P2/3R4 b - - 1 33,f6e4 e5f7 h8g8 f7h6,2311,ab mt
279sA,r1bqk2r/pp3ppp/2n1p3/8/3N2Q1/P1nBB3/2P3PP/R3K2R b KQkq - 1 12,g7g6 d4c6 b7c6 g4d4 d8d4 e3d4 e8g8 d4c3,2337,ga
00DZe,8/5k2/7p/p1P1bPpP/Pp2P3/1P1pBK2/8/8 w - - 1 47,e3f2 g5g4 f3e3 e5d4 e3d3 d4f2,2378,al en sp
JENIn,8/5k2/2p1b3/p1P2p2/1p1p2p1/1P3qB1/P2R1P2/5BK1 b - - 0 52,d4d3 f1g2 f3e2 d2e2 d3e2 f2f4 g4f3 g2f3,2390,en ge
2x45e,6k1/pp6/1b1Q2p1/5P1p/1P4KP/P4R2/8/7q w - - 0 41,g4f4 h1c1 f4e5 b6c7 d6c7 c1c7,2348,en fe
BFHFS,r5k1/1pp3p1/3p2q1/8/1PPRp1bQ/4Br2/5P2/6RK b - - 1 38,g6f5 g1g4 f3e3 f2e3 a8a1 h1h2,2343,ve
BWB2K,3Rnrk1/1p3ppp/2p5/5NQ1/8/1b4P1/5P1P/4qBK1 b - - 5 28,b3c4 g5g7 e8g7 f5h6 g8h8 d8f8,2350,al gr mt op
G4FdF,4rrk1/5pp1/1p4qp/p2pP3/b1pQ2R1/2P1PN1P/1P4P1/5RK1 b - - 1 30,g6d3 d4d3 c4d3 g4a4,2315,ab
CLKZo,4rrk1/2p3bp/3p2p1/RP2n3/2PB1q2/5P1P/1Q2B1P1/3R2K1 w - - 1 30,a5a7 e5f3 e2f3 e8e1 d1e1 g7d4 b2d4 f4d4,2306,al ga op
990jb,5Q2/8/5pqk/7p/6p1/5PPP/6K1/8 b - - 1 54,h6g5 f3f4 g5f5 f8c8 f5e4 c8c2 e4d5 c2g6,2349,en sp
DoBuZ,r3r1k1/2p2p1p/3pb1p1/pp6/1q2P2P/1P3P2/PQP3R1/1K5R b - - 0 24,c7c5 c2c3 b4e4 f3e4,2304,ge
GE9Nu,1k1rr3/1pp2p2/p4Np1/2P2bP1/q2P3P/5P2/PP1Q4/2KR3R w - - 1 22,f6e8 d8d4 d2c3 d4c4 d1d8 b8a7 c1d2 c4c3,2306,fe
01zXC,8/8/4kpp1/8/5PP1/5K2/8/8 w - - 1 52,f3g3 e6d5 f4f5 g6g5 g3f3 d5d4,2365,en ve
LB2Co,r4qk1/p1p1Rp2/1p1p2p1/8/2r5/5Q2/PP4PP/5RK1 b - - 3 24,a8e8 e7f7 f8h6 f3d5 h6e3 f7f2,2351,ab en
61DDw,r2q1rk1/1b2bppp/pp3n2/2p5/P2pNP2/1B1P4/1PPBQ1PP/4RRK1 b - - 4 16,f8e8 b3f7 g8f7 e4g5 f7f8 g5e6 f8g8 e6d8,2320,al ga op
M23J9,r4rk1/pb2qpb1/2p1p1p1/1p6/3P4/1B2PQ2/PP3PPR/2K4R b - - 3 20,c6c5 h2h8 g7h8 f3h3 f7f5 h3h8 g8f7 h1h7 f7e8 h7e7,2326,op sp
5Tqdt,7k/6pp/8/6p1/1B2K1n1/5P2/6PP/8 b - - 0 39,g4h2 b4d6 h2f1 e4d3 h7h5 d3e2 f1d2 e2d2,2365,en ge
Kle52,1nb2rk1/r4ppp/p2p1P2/1ppNp1q1/4P3/3P4/PPP3PP/R2Q1RK1 b - - 0 13,c8b7 f1f5 g5h6 f5h5 h6g6 d5e7 g8h8 e7g6,2323,fe ga
H8ZVk,8/4PR1p/p3r2k/1b1p2pP/5PP1/6K1/8/8 b - - 0 35,g5f4 g3h4 e6e5 g4g5 e5g5 f7f6 g5g6 h5g6,2303,en ve
2XGii,2r1k2r/1p1B1ppp/p3pq2/8/8/8/P4PPP/3QR1K1 b k - 0 19,e8d8 d7c6 f6d4 d1d4,2334,ab en
KNtWs,2rqk2r/1p1b1ppp/p3p3/n2pPn2/3P4/3Q1N2/PP1NBPPP/R4RK1 w k - 4 14,f1c1 c8c1 a1c1 d7b5 d3a3 b5e2,2354,sp
DH40l,4r1k1/Q1R3pp/1r1qnp2/3b4/3P4/1P3N1P/P2N1PPK/2R5 w - - 1 26,h2g1 b6a6 c7d7 d6a3 a7a6 a3a6 d7d5 e6f4,2331,ge
0iyhE,q7/p5k1/1pn1b1p1/6P1/2p4Q/2P5/PP6/3R2K1 b - - 0 29,c6e5 h4d4 a8d5 d4d5 e6d5 d1d5,2375,en fe
Bg2jp,r6k/pppb2p1/3b3p/3P4/3QR3/2P1Bq2/PP3P1P/4R1K1 w - - 3 22,e3f4 d7h3 e4e8 d6f8 e8f8 a8f8,2347,ve
Ex3UC,6r1/1q1Q4/4p1k1/1p3p2/2p5/2P1PnP1/4NP2/3R2K1 w - - 7 42,g1g2 f3h4 g2f1 b7g2 f1e1 h4f3,2320,ab en mt
BImMn,5k2/1p2n1pp/6b1/1B6/4N1P1/2P2pK1/r4P2/3R4 b - - 0 29,g6e4 d1d8 f8f7 b5c4 e4d5 d8d5 e7d5 c4d5 f7g6 d5a2,2316,en ga
Lj8Yi,8/8/2P1p1pk/5p2/Q5K1/6P1/5P1P/5q2 w - - 0 45,g4f4 f1e2 g3g4 e2g4 f4e3 g4a4,2328,en sp
I99j4,3r1rk1/1pqn1p1p/2p2bpQ/p3p3/P3Pn2/1BN1B2P/1PP2PP1/3RR1K1 w - - 5 18,g2g3 f6g5 e3f4 g5h6,2304,ge
4Pbps,r4rk1/pp2q3/2p2b1Q/4p3/3n4/3B4/PP4P1/4RRK1 b - - 2 30,e7g7 d3c4 f8f7 h6f6 g7f6 f1f6,2379,fe
K0mVh,1k6/1p6/2p5/KPPp2p1/3P2P1/8/8/8 b - - 4 52,b8c7 b5c6 c7c6 a5a4 b7b6 c5b6 c6b6 a4b4,2336,en ve
3lq0J,3r4/p5PP/2k1R3/8/8/8/1p3PK1/2q5 b - - 1 52,c6d5 g7g8q b2b1q e6e1 d8g8 h7g8q,2384,ab en
I0Gpf,r5k1/1pp2p2/p1n1p1pq/4P1n1/P1PPQ1R1/5P2/5PKP/RB6 w - - 7 23,e4f4 h6h3 g2h1 h3f1 g4g1 f1g1 h1g1 g5h3 g1f1 h3f4,2330,al ga op
Gmzam,2qrk2r/1p3pp1/p1p1bb2/4p3/2P1P3/1P2BQP1/P3NP1P/R2R2K1 w k - 3 19,h2h4 d8d1 a1d1 e6g4 f3h1 g4e2,2337,sp
AVZR4,r1b1r1k1/1p3pp1/pq1p3p/3Pp2n/P3P3/2NQPN1P/1P4PK/R3R3 b - - 0 21,b6b2 e1b1 b2f2 c3e2 f7f5 b1f1 f5e4 d3d2 f2f1 a1f1,2324,ge
L9RZF,5N1k/5Qp1/p6p/1p6/4n3/6B1/PP3PqP/2K5 w - - 5 32,g3e5 g2f1 c1c2 f1e2 c2b3 e2d1 b3a3 d1a4,2357,en mt
H77Nn,r2r2k1/p1q2pp1/1p1p3B/2pRbP2/4P1Q1/1P6/2P3PP/5R1K b - - 2 21,c7e7 h6g7 e5g7 f5f6 e7f6 f1f6,2359,fe ga op
A40SL,1r6/1P1R4/5p2/5kp1/3Pp3/7P/5K2/8 b - - 1 42,f5f4 d7e7 e4e3 f2e2 f6f5 d4d5,2310,en ve
BT6jg,2r3k1/2B2ppp/p3p3/P5b1/4b3/8/1PP1BPPP/1K5R w - - 1 19,c7b6 c8c2 e2f3 c2c1 b1a2 e4b1 a2b3 c1h1,2334,ab en
FYVUW,6r1/k1pq1p1p/p1p3r1/3pP3/3P2P1/1RP2P1b/P2NQ2K/6R1 b - - 0 24,h3g4 e2a6 a7a6 b3a3 a6b7 g1b1 b7c8 a3a8,2327,al mt op
CmySH,1r5k/1p3Rp1/p2p2P1/2pP4/P5Q1/8/7q/5K2 b - - 1 37,b8e8 g4f3 h8g8 f7g7 g8g7 f3f7 g7h6 f7h7 h6g5 h7h2,2376,al en ga op sp
GZr1Z,r4rk1/5ppp/3Ppn2/p1B5/3Pb3/1B4R1/1q3P1P/R2QK3 b Q - 7 23,g7g6 c5a3 b2a1 d1a1,2311,ge
AgiSS,5r2/pbpQnqbk/1p4pp/4B3/2P3B1/5P2/P4P1P/4RNK1 b - - 6 27,b7f3 e5g7 f3g4 g7f8 g4d7 e1e7 f7e7 f8e7,2393,fe
AabKG,8/pp3p2/2p3p1/2k5/5PPP/P7/5K2/8 b - - 0 36,c5d5 h4h5 g6h5 g4h5 d5e6 h5h6 e6f6 f4f5,2329,en ve
5AFYY,r1bq3r/ppp3pp/1bn3k1/3pP1N1/8/2P3Q1/P4PPP/RNB2K2 b - - 0 15,d8d7 g5e6 g6f5 e6g7 d7g7 g3g7,2307,ab al
DGU5D,rnb1kb1r/ppp2p1p/8/3p4/3P1p1q/2N3p1/PPP1K1PP/R1BQ1BNR w kq - 0 10,g1f3 h4e7 f3e5 c8g4 e2d2 g4d1,2375,fe sp
0IObO,5rk1/1ppq1pp1/1p1p3p/1r2p2n/RPP1P2B/3P1N1b/5PP1/3Q1RK1 b - - 0 18,d7g4 h4g3 h5g3 f2g3 b5b4 a4b4,2397,ge
ECnp4,2b3k1/p7/2p1p2p/1pN3p1/3r4/P5Pn/1P3rKP/1BR1R3 w - - 0 29,g2h3 g5g4 h3h4 f2h2,2307,al mt
EaalM,6k1/p4p1p/5P2/3p2K1/3b4/3Br1P1/7P/2R5 b - - 0 39,e3g3 g5h4 d4f6 h4g3,2318,en ve
EYgEr,4r1k1/p4ppp/2p4r/2N5/4n1qP/1P4P1/P1Q1PP1K/2R2R2 w - - 1 25,h2g2 e4g3 f2g3 e8e2 c2e2 g4e2,2304,ab ga
ChGwN,6k1/8/p6Q/1b6/1P5P/P5P1/5P2/4q1K1 w - - 1 49,g1g2 b5f1 g2f3 e1e2 f3f4 e2d2 f4e5 d2h6,2333,en sp
AOKSP,5rk1/1ppq2b1/p2p3p/3Pp1p1/1PPnB3/P2Q1N2/5rPP/R3R1K1 b - - 1 24,d4f3 g2f3 f2b2 d3c3 b2h2 g1h2,2398,ge
7inN2,2k4r/1p1r1qp1/2B5/2Rb2P1/Q4p1p/7P/PP3K2/2R5 b - - 0 32,d5c6 a4a8 c8c7 c5c6 b7c6 c1c6,2345,mt
4hnYQ,2b2rk1/4rp1p/6pQ/p2qp1P1/2p5/B4R1P/5RPK/8 b - - 1 37,d5e6 f3f6 e6d7 h6f8 g8f8 f6f7,2306,al fe op
C64hY,8/P7/4k3/r6p/4K2P/6P1/5B2/8 b - - 2 84,e6f6 f2b6 a5a4 e4d5 f6f5 d5c6,2382,en ve
IAIXK,4Q3/5Np1/5bkp/3Pp3/3nPq2/1q4NP/5PPK/8 b - - 5 41,d4e2 f7g5 g6g5 e8h5,2335,ab al mt op
7BMj6,2r2rk1/pb2R1p1/1p5p/8/2Np1q2/P2B1nN1/1PP3PP/R2Q2K1 w - - 0 26,g1h1 f4h4 g2f3 b7f3 d1f3 f8f3,2367,ga op
3x078,r1bq1b1r/pp4pp/2p5/3NP3/1Pk5/P7/4QPPP/n1BK3R b - - 1 15,c4d4 c1b2 d4d5 e2d3 d5e6 d3d8,2334,ga op sp
2FIwv,2qr2k1/1br2pp1/pQ2p2p/n3N3/P1PN1n2/8/5PPP/1RR2BK1 b - - 2 25,c7c5 d4c6 c5c6 e5c6,2332,ge
62XFB,br2q1k1/p1p2ppp/2pprn2/6B1/4PP2/1RPB4/P1PQ2PP/4R1K1 b - - 0 16,f6e4 b3b8 e8b8 e1e4 e6e4 d3e4,2396,fe
BDbog,8/4Npkp/4r1p1/8/2P5/1P3P1P/3Q1KP1/1q6 w - - 1 45,d2d4 f7f6 e7f5 b1f5,2383,en ve
KVz4D,8/1R3Bk1/5pP1/3P4/4P1K1/3r3p/rp6/8 b - - 1 59,h3h2 f7e6 g7g6 e6f5 g6h6 b7h7,2311,ab en mt
IPv8G,8/p6p/P1pkr1b1/4Rp2/5Pp1/2PB4/5KPP/8 w - - 3 36,d3f5 e6f6 f5g6 f6f4 f2e3 d6e5,2369,en op sp
AiT0e,rn3rk1/pp3pp1/4b2p/8/1b6/3BPN2/PP1N1PqP/R2QKR2 b Q - 5 14,e6h3 f1g1 b4d2 e1e2 d2e3 g1g2,2300,ge op ve
HDxWA,2b1k2r/3n1ppp/1qrPp3/6P1/pp1pQP2/1P1P3P/1BP5/1NKR2NR w k - 2 21,b3a4 d7c5 b2d4 c5b3 c1b2 b3d4,2372,fe
Fl7Eu,3r2k1/1p3q1p/2p3p1/5p2/p7/PbQBrP2/1P4PP/1KRR4 b - - 2 27,c6c5 d3c4 e3c3 d1d8 g8g7 c4f7,2301,ab fe op
1EGvn,k4r2/1p6/2n1p1Q1/1q1p2p1/8/4R3/4NP2/5K2 b - - 0 36,c6d4 g6g7 b5b1 f1g2 b1f5 e3a3 a8b8 g7d4,2374,en ga
D0oGs,8/5Rkp/p3p1p1/1p2P1N1/3P2P1/1P5P/P3qPK1/4b3 b - - 0 38,g7h6 h3h4 e2g4 g2f1 g4h4 f7h7 h6g5 h7h4,2383,en sp ve
5yREb,4r1k1/1p3pp1/p4n1p/5B2/6P1/1P2nPP1/3rNK2/R3R3 b - - 5 25,e3c2 a1a2 c2e1 a2d2 e1f3 f2f3,2364,ge
83IT9,r3k1r1/ppp5/2nb1B2/3p3p/3P4/2P2N1q/PP2B3/RN1Q1RK1 w q - 1 18,g1f2 h3g3 f2e3 d6f4 e3d3 g3g6,2362,mt
5RvZH,3rk3/8/3r1pN1/4RQ2/2P5/1P4qP/P5P1/6K1 b - - 0 43,f6e5 f5f8 e8d7 f8g7 d7e6 g6f8 d8f8 g7g3,2342,ab en
224rb,4b3/8/5k1P/5p2/4pK2/4P1N1/8/8 b - - 0 52,e8d7 g3h5 f6g6 h6h7 g6h7 h5f6 h7g7 f6d7,2381,al en ga
Ep6fI,8/1q4k1/4r3/4p3/3P2Q1/7P/1p5K/1B6 b - - 1 47,g7f7 g4f5 e6f6 f5h7 f7f8 h7b7,2341,en sp
1NqXe,1r2k2r/2p2ppp/p3pn2/1p6/1b5P/1PNP4/P1bK1PP1/R1B2B1R b k - 2 15,f6d5 c1b2 b8b6 a1c1 c2b3 a2b3,2321,ge
EOmAC,r2qkbnr/2ppnpp1/b2P3p/p7/Pp2P3/1B3N2/1P3PPP/RNBQK2R b KQkq - 0 11,e7c6 b3f7 e8f7 d1d5 f7e8 d5h5 g7g6 h5g6,2326,al mt op
EhFI7,8/5p2/2k3p1/p2pPp1p/2bP1P1P/1NP3P1/r1K5/1R6 w - - 3 47,b1b2 c4b3 c2b3 a2b2,2332,al en fe
5kKQr,8/2k5/4p2p/N1KbP3/7P/8/8/8 w - - 0 39,a5c4 d5c4 c5c4 c7b6,2307,en ve
7rSeg,2r1brk1/1p3p1n/p3p1B1/3pB3/3P4/1K2b2P/PPQ1Nq2/R5R1 b - - 3 23,c8c2 g6f7 g8f7 g1g7,2315,ab al mt op
BSdDd,2Q5/5Qb1/6pk/3K1n1p/7P/1r1p4/8/8 w - - 3 42,d5e4 f5d6 e4e3 d6f7 c8c4 b3b7,2302,en ga ve
LNMco,8/8/4pk2/8/7R/5B1P/r2n1KP1/8 w - - 2 49,f2g3 d2f1 g3f4 e6e5 f4e4 a2a4 e4d3 a4h4,2314,en sp
FrQPB,3rr1k1/pQ3bp1/3Bpn2/2Pp2q1/5p1p/P4P2/1PP1R1P1/4RNK1 w - - 0 33,d6e7 e8e7 b7e7 d8d7 e7d7 f6d7,2345,ge op
GKwfx,r3r3/pbpn2p1/1p2pqk1/4ppNn/3P2PQ/2P5/P1PB1P1P/R4RK1 b - - 0 19,h5f4 h4h7 g6g5 h7h5,2389,fe mt op
9BYJb,2r1r1k1/pb3pp1/1p1p1qnp/4p3/2PP3P/1P2QNP1/P3BP2/3RR1K1 w - - 0 19,h4h5 e5d4 e3d4 e8e2,2341,ab
AZe0L,5Q2/7p/5ppk/p7/8/5qP1/Pr3P1P/5BK1 b - - 3 32,h6g5 f8c5 g5h6 c5c1 h6g7 c1b2,2316,en ga
9pWd5,r1br2k1/ppp1qpp1/7Q/4p3/5R2/4P3/PPP2P2/2K3R1 b - - 0 21,g7g6 g1h1 f7f5 h6h8 g8f7 h1h7 f7e6 h7e7,2384,sp
8K4D4,4rrk1/1p1Q2p1/7p/1p1P1p2/P1q5/8/6PP/R4RK1 w - - 0 26,a4b5 c4c5 g1h1 e8e7 d7e7 c5e7,2375,en ge
MFf1j,2b2r2/6bk/1q4pp/1Bn1p3/2P3p1/6B1/1P1Q1NPP/4RK2 w - - 2 27,g3e5 c5d3 e5g3 d3e1,2339,fe
A8pI7,8/1p6/8/2K5/1P6/3k4/8/8 b - - 0 51,d3e4 b4b5 e4d3 b5b6 d3e4 c5d6,2316,en ve
Aabfb,3r1r2/pp3pkp/2n1bNp1/8/4P2P/2Q5/PPPR1Pq1/2K1R3 b - - 8 20,d8d2 f6e8 g7h6 c3g7 h6h5 e8f6 h5h4 g7h6,2386,ab ga mt
Dv6DR,5b1k/5P1q/p3N1p1/1p1pP3/3P2Q1/P7/1P3RK1/2r5 w - - 1 40,e6f8 h7h1 g2g3 c1g1 g3f4 h1e4 f4g5 e4g4 g5f6 g4h4,2388,en sp
JCI4H,r4r1k/1p1n4/1p5p/2pN2p1/3pP3/PQ1P2P1/5q1P/RR5K b - - 1 23,f8f3 a1a2 f3d3 a2f2 d3b3 b1b3,2316,ge
HlGb7,2r1k1r1/1pq2p2/p1b1Nb1p/8/2P5/1P1R2P1/4QP1P/4R1K1 b - - 0 23,f7e6 e2e6 e8f8 e6f6 c7f7 f6d6 f8g7 e1e7,2336,fe ga
D4Yhv,8/8/8/8/3K1pkP/6P1/8/8 w - - 0 59,h4h5 f4g3 d4e3 g4h3 e3e2 g3g2 e2f2 h3h2,2321,en ve
AlWVv,rn2kbnr/pp2pppp/3q4/8/6b1/5N2/P1QBPPPP/3RKB1R b Kkq - 7 12,g4f3 c2c8 d6d8 c8d8 e8d8 d2a5 d8e8 d1d8,2329,ab al mt
MLsx0,r4rk1/1b5p/pBn2qp1/2Npn3/PP6/NBQ5/5PPP/R5K1 w - - 6 25,c5b7 e5f3 c3f3 f6a1 f3d1 a1d1,2337,ab al ga sp
E6OAW,8/pp2b1k1/4p3/5pp1/8/2P2QNr/P3KP1q/3R4 b - - 1 34,g5g4 f3b7 g7f6 d1h1 h2h1 g3h1,2300,en fe ge
8rUtN,8/1p6/1p3k2/8/bPpN1K2/P1P5/8/8 b - - 1 42,a4c6 d4c6 b7c6 a3a4 f6e6 f4e4,2309,en ve
3Fqx1,r6r/2q1b1p1/1p2kpQ1/p1Pp4/3P3P/5PP1/PP1B1K2/7R b - - 0 27,b6c5 h1e1 e6d7 e1e7 d7e7 g6g7 e7e6 g7c7,2303,al sp
5j4in,r7/2k2N2/1p2p3/1P2P3/2Pn1KP1/5P2/8/3B4 w - - 7 45,g4g5 a8a1 f7h6 a1d1 g5g6 d1g1 h6g4 d4f5,2307,en ge ve
8CmhI,2R5/pp1k1p1r/1q2pB2/3p1b2/3P2p1/1P2P3/3NBPPb/2R2K2 b - - 8 25,h2d6 c8d8 b6d8 e2b5,2355,mt op
6RDRk,rnbqr1k1/ppp1bppp/5n2/3p2B1/3P4/2NB1N2/PPP2PPP/R2QK2R w KQ - 7 8,d1d2 f6e4 d3e4 d5e4 g5e7 e4f3,2373,fe
C38Al,r1b1k2r/pp1n1ppp/2p2n2/4p3/4P3/1Bq2N2/P1P2PPP/1RBQ1RK1 b kq - 1 11,e8g8 c1d2 c3c5 d2b4 c5b4 b3f7 f8f7 b1b4,2363,ab op
2LsNn,r1b2r2/1pqp1pkp/p2Npnp1/6P1/2B5/5Q2/PP3P1P/3R1RK1 b - - 0 17,f6e8 f3f7 f8f7 d6e8 g7f8 e8c7,2333,al ga op
I69Yl,r1bqk2r/pp1p2pp/4ppn1/8/2Q5/2N3P1/PPP2PP1/R3KB1R b KQkq - 0 12,b7b6 c4e4 d7d5 e4g6 h7g6 h1h8 e8e7 h8d8,2316,sp
JCknS,r1r5/1p2p1kp/p2pbpp1/2n5/P1PQP3/1qN2P2/4BRPP/1R5K b - - 1 20,b3c2 e2f1 c5b3 d4e3 c2b1 c3b1,2367,ge
Iwqjd,3r2k1/1p3pp1/7p/p7/2b2P2/2P5/P4qPP/R1QBN2K w - - 1 29,e1f3 c4f1 f3h4 f1g2 h4g2 f2f1,2384,mt op
6W8dz,rn2r1k1/p5b1/b2pP1pp/q1p5/4B3/2N4P/PP3PP1/R1BQK2R w KQ - 3 16,e4a8 g7c3 b2c3 a5c3 d1d2 e8e6 e1d1 a6e2 d2e2 e6e2,2344,fe ga
4KJ7i,4r3/p7/2kPrn2/2p4p/2R1Npp1/5P2/P5PP/4RK2 b - - 0 31,g4f3 c4c5 c6d7 c5c7 d7d8 e1b1,2355,en ve
4eGMp,3rk2r/pp3ppp/5P2/q7/1n6/4PP2/PP4PP/1R1QKBNR w Kk - 1 12,d1b3 b4d3 e1e2 d3c1,2330,ab
FTvnH,r1b1q2r/pp1kb3/2p1pp1p/3n4/2B2B2/7Q/PPP2PPP/R2R2K1 b - - 7 16,e7d6 d1d5 c6d5 c4b5 d7d8 b5e8,2380,fe op sp
D7PyT,3B2k1/2pn3p/1b1q2p1/p7/PP1PQ2P/2P3P1/5P2/6K1 b - - 2 27,a5b4 d8e7 d6e7 e4e7,2327,en ge
0vLbj,6k1/p4pp1/7p/2p4N/6Q1/5P1P/qr1p4/5BK1 b - - 1 30,g7g6 g4c8 g8h7 c8f8 g6h5 f1d3 f7f5 d3f5,2341,en mt op
3Ab9e,5r2/1p3p1k/p5qp/3p1p2/PP3P2/5P1P/5Q2/6RK b - - 8 36,g6h5 f2g2 h5g6 g2b2,2332,en ve
7VzJ3,r5r1/2p4k/1pP1p2p/1P1pNb2/p2PpP1q/P3P1RP/1Q4RK/8 w - - 11 36,b2b4 f5h3 b4e1 h3g2,2338,ab
6iADM,3r1rk1/pp3p2/1q5p/3BbNp1/1PP5/P5P1/4Q1P1/3R1K2 b - - 2 30,e5c7 e2b2 b6g6 f5e7 g8h7 e7g6,2336,ga
IQWbX,r1bq1r2/5pp1/pn2pbk1/1p1p2N1/3P2QP/P1N1P3/1P3PP1/2R1K2R b K - 3 15,e6e5 h4h5 g6h6 g5f7 h6h7 g4g6 h7g8 f7d8,2322,al
HCYDZ,8/4k3/7R/8/4P3/r2pK3/8/8 w - - 5 72,h6h2 d3d2 e3e2 d2d1q e2d1 a3a1 d1e2 a1a2 e2f3 a2h2,2355,ab al en sp
Jy75T,r6k/pppq2p1/3p3p/4nbnQ/8/P1NPN2P/BPP3P1/R5K1 w - - 0 19,h3h4 g5f3 g2f3 f5g6 h5g4 e5g4,2329,ge op
9c81K,r3k2r/pppn1ppp/4p3/1q6/1b1PbB2/P3PK2/1P3PPP/R2Q1BNR w kq - 3 13,f3e4 d7f6 e4f3 b5h5 f3g3 f6e4,2314,mt
BMPwY,2r4k/bp1q3p/p2p1Np1/5r2/1P2pR2/P3P2Q/B1P3PP/1K6 b - - 0 29,d7g7 f6h7 g7h7 f4h4,2354,fe op
5HniW,6N1/p2p1k1P/2pb4/5R2/P4p2/1Pp5/K1P5/7r b - - 5 35,f7e6 f5f6 e6d5 g8h6,2379,en ve
HXc1H,rn2k2r/pb1p1pbp/6p1/q1pP4/4n3/1PN5/PB2NPPP/R2QKB1R b KQkq - 1 11,b7d5 d1d5 e4c3 d5d2,2357,ga
JGPtF,5rk1/r4p2/pp4pp/2pR4/7q/P1B1P3/1PP2P2/2K2Q2 b - - 0 23,f8d8 f1h3 h4e7 h3h6 f7f6 h6g6,2354,en sp
9QAru,N6r/pb1k1pbp/2Np2p1/4p3/4P3/4QP2/qPP3PP/2KR3R w - - 1 17,e3a7 g7h6 d1d2 a2a7 c6a7 h8a8,2326,fe ge
Iuvbs,8/7k/4Q3/6pp/2Pbp3/1P5P/P2qRKP1/8 w - - 3 44,f2f1 d2f4 f1e1 f4c1,2334,en mt
K306D,3r2k1/pp3p1p/2n3p1/8/8/1BB2Q2/PPK2PPP/5q2 b - - 5 24,d8f8 f3f6 c6b4 c3b4 f1e2 c2c1 f8c8 b4c3,2309,en ve
KL3fn,8/3p2k1/4p3/p7/Np6/1P4PB/P4n1Q/4q1K1 w - - 7 53,g1g2 f2e4 h2g1 e1g3 g2f1 e4d2 f1e2 g3g1,2300,ab al en
1VXgW,r1b1r1k1/1p1nppbp/p1qp2p1/3N4/P1B1P3/1P2B2P/2P2PP1/1R1Q1RK1 b - - 3 14,e7e6 c4b5 a6b5 a4b5 c6b5 d5c7 b5c6 c7e8,2330,ga op
9ihKj,r4rk1/3pq1p1/4p3/1P1nPp2/p2P4/5P1R/5P1K/2Q3R1 b - - 3 26,a4a3 c1h6 d5f6 h6h8 g8f7 g1g7 f7e8 g7e7,2303,fe sp
3knv4,r4rk1/5pbp/p3p1p1/3p4/1R1n4/3PB1PB/P1q1PP1P/1Q2R1K1 b - - 1 20,d4e2 e1e2 c2e2 h3g4 a6a5 g4e2,2354,al ge op
Agerc,2r3k1/pp3p1p/1q2p1pB/3nP3/7P/3R1Q2/1r1R1PPK/8 b - - 17 36,c8c2 f3f6 d5f6 d3d8 b6d8 d2d8 f6e8 d8e8,2375,mt op
He7C7,4k3/r6p/pR2PPp1/1p4P1/8/2K5/r6P/8 b - - 5 40,a2a3 c3b2 a3d3 b6b8 d3d8 f6f7 a7f7 e6f7 e8f7 b8d8,2306,en ve
Ej95q,5rk1/1pR2pp1/PQ3n1p/3p4/8/P3P1PB/1B1q3P/4n2K w - - 0 25,b2f6 e1f3 b6b2 d2d1 h1g2 f3e1 g2g1 e1d3 h3f1 d3b2,2306,ab
Hazd3,r1r3k1/5ppp/2n1pb2/qN1p3P/P1R1P1P1/1P2B3/4Q3/1K5R w - - 0 27,e3d2 a5b5 a4b5 a8a1 b1c2 c6d4 c2d3 d5c4,2367,ga op
2vCMP,1k4r1/p1pR4/1pp5/2b1BB2/4P2p/7P/q1P2PP1/5RK1 b - - 3 27,c5d6 f1a1 a2c2 e5d6 c7d6 d7a7 b6b5 a7a8 b8c7 a8g8,2355,sp
KhvKT,5r1k/1Q4pb/3q1p1p/3P3P/1p1N4/4B3/PPr2PP1/3R2K1 b - - 3 35,c2b2 d4e6 f8g8 e3f4 d6f4 e6f4,2324,ge
B9unh,5r2/4pp2/k1R5/1p1P4/pR2B1b1/Pn2b3/1P4P1/5K2 b - - 3 38,a6a5 b4b5 a5b5 e4d3 b5a5 c6a6,2332,al mt op
MPuOJ,r1b2qr1/ppp2p1k/3p1b2/5P1p/4PQ2/2N2B1P/PPP5/2KR3R w - - 0 22,f3h5 f6g5 h5g6 h7h6 f4g5 h6g5,2333,fe ve
22vWR,r4r2/p2n1pkp/1p3qp1/2pb1PN1/8/2PB4/PP4PP/R1Q2RK1 b - - 1 17,h7h6 g5h7 g7h7 f5g6 f7g6 f1f6,2388,ab al op
1DwPa,6k1/5pbp/Bn4p1/1p6/6q1/1Q4P1/PP1rNP1P/4R1K1 w - - 0 27,a6b5 d2b2 b3e3 g4b4 e1d1 b4b5 d1d8 g7f8,2387,ga
ABsjP,4rk2/1p1Rb1p1/5p1p/3Q4/2PN3P/1P1K4/5PP1/3q4 w - - 5 35,d3e3 e7d6 d4e6 e8e6 d5e6 d1e1 e3d4 e1e6,2343,ab en op sp
Hp4Ue,2r2rk1/pp2qpp1/5n1p/8/7Q/2N3PP/PPn2PK1/1RBR4 b - - 0 23,c2e1 d1e1 e7e1 c1e3 e1b1 c3b1,2393,ge op
FNYY6,3r3r/pkp3q1/1p1p4/3Pp3/R7/3Q2P1/P1P5/1R4K1 b - - 1 26,g7h6 d3a6 b7b8 b1b6 c7b6 a6a7 b8c8 a4c4,2367,al en mt op
FimHJ,r4k1r/3b1ppp/1p1q4/pP1pNp2/3P4/4Q3/6PP/1R2R1K1 b - - 1 25,a8e8 e3a3 e8e6 e5d7,2335,fe
HFwt9,8/8/3k4/N4K2/2P3p1/4p1P1/8/8 w - - 0 53,c4c5 d6c7 a5c4 e3e2 c4e5 e2e1q,2313,en ve
KqPs0,r3k2r/p2p1ppp/bq2p3/2p5/6Q1/PNn1B3/2P2PPP/R3K2R b KQkq - 1 15,d7d6 g4g7 b6b5 b3c1 e8c8 g7c3,2322,ga
6ylZ8,1k3r2/1pp5/pbnp1r2/8/2BPQ3/7P/PP3PP1/R5K1 w - - 0 24,f2f3 f6f4 e4h7 f4d4 g1h2 d4c4,2304,sp
7zYmO,r2qr1k1/ppp2ppp/8/8/2B3b1/N2p4/PPP3PP/R1BQ2K1 w - - 0 15,d1g4 e8e1 g1f2 d3d2 c1d2 d8d2,2311,ge
3ecq2,r5k1/2p1r2p/1p3P2/2q1p1P1/2P1P3/3R3R/p2K4/7Q w - - 0 38,f6e7 c5f2 d2c3 a8a3 c3b4 f2c5,2342,en mt
JtkUN,2k2r2/pp4r1/1bn5/8/4pB2/1N6/P1P2PPP/3R1RK1 w - - 0 24,f4g3 g7g3 h2g3 e4e3 d1d2 e3d2,2366,fe op
FR0y4,r7/5k2/3p1P1R/1r2p3/4P3/1p3P2/3R4/1K6 w - - 0 38,d2d6 b3b2 d6d7 f7e6 d7e7 e6d6 f6f7 d6e7 f7f8q a8f8,2366,en ve
EDD2S,2r1r1k1/1b3pp1/p2b1q1p/1p1pn3/1P6/P1N1PNP1/4QPBP/2R2RK1 w - - 0 18,f1d1 c8c3 c1c3 e5f3 g2f3 f6c3,2358,ab
2BWe9,Q4rk1/p3bpp1/6b1/1B4Pp/5PnP/P1N5/1P5R/R2QK1q1 w Q - 0 21,b5f1 g1g3 h2f2 g3f2,2370,ga mt
17RI3,3r2k1/5pp1/rpp4p/8/P7/n1N2P2/1RP2KPP/7R w - - 3 29,f2e2 a3c4 b2b4 d8d2 e2e1 d2c2 b4c4 c2c1 e1f2 c1h1,2379,en op sp
MNtAV,5k2/1p4bQ/p2rq1B1/8/5P2/1P2P2p/P7/5RK1 w - - 3 37,g6f5 e6e3 g1h1 d6h6 h7h6 g7h6,2338,en ge
0dF7N,r4r2/p1q2p1k/5Qp1/2ppRp1p/3P3P/8/PPP3PK/5R2 w - - 0 24,d4c5 a8e8 f1f5 e8e6 f6e6 f7e6,2393,en fe
BaQQb,r2qkbnr/pp2pppp/2n5/1BPpP3/6b1/5N2/PPP2PPP/RNBQK2R w KQkq - 5 7,f3d4 g4d1 d4c6 d8c7 c6d4 e8d8,2330,ve
1w02u,r2q1r1k/3NbpB1/p3p2p/2p5/3P3P/P1p1P1R1/1Pb2PP1/1BR1K3 b - - 0 19,h8h7 d7f6 e7f6 b1c2 h7g8 g7f6,2322,ab mt
IyYlW,2r3k1/R5bp/6p1/1b3p2/P4P2/1P1PB1P1/7P/2r2RK1 w - - 0 32,f1c1 c8c1 e3c1 g7d4 g1g2 b5c6 g2f1 d4a7,2321,en ga
FTWA6,3r1rk1/1bqnbppp/1p1p4/p1p2B2/P1P1PR2/1P1P3P/1B1N2P1/R2Q2K1 b - - 2 17,d6d5 f5h7 g8h7 d1h5 h7g8 b2g7,2326,al op
BIvwD,5rk1/p2Rbp2/2Q4p/2p3p1/2PpN3/3P2P1/4PRKP/1r2q3 w - - 4 24,d7e7 g5g4 e4f6 g8h8 f6g4 e1h1 g2h3 h1c6,2339,sp
G1Vhz,r4rk1/1p1b1ppp/pqn1p3/3p2N1/3P4/4P3/PP2B1PP/R2Q1RK1 b - - 2 16,b6b2 d1d3 f7f5 f1b1 c6b4 b1b2,2383,ge
10ZGs,8/2k5/1b1p4/1bpPp1p1/4PpP1/r1BP1P2/4B3/2R2K2 w - - 32 63,f1e1 a3c3 c1c3 b6a5 e1d2 b5a4,2390,en fe op ve
`;
