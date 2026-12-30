import subprocess,sys
lev=sys.argv[1];S=eval(sys.argv[2]);out=sys.argv[3]
subprocess.run(['timeout','114','python3','lv.py',repr(["proto.cv(%r,%d,%s)"%q for q in S]),out,lev])
